"use client";
import Link from "next/link";
import { Heart, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import type { Text } from "@/lib/shop";
import { Field, Notice, useCheckedForm } from "./Form";
import { Loading } from "./Loading";
import { useShop } from "./ShopProvider";

// There is no customer service behind the shop yet: the account lives in this browser,
// with only a salted hash of the password.
type Account = { name: string; email: string; salt: string; hash: string };
const KEY = "wondernest-account";
const SESSION = "wondernest-signed-in";

const hex = (bytes: ArrayBuffer | Uint8Array) => Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
async function hashPassword(password: string, salt: string) {
  const text = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", text.encode(password), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: text.encode(salt), iterations: 210000 }, key, 256));
}
function readAccount(): Account | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "null");
  } catch {
    return null;
  }
}

export function AccountView({ text }: { text: Text }) {
  const [account, setAccount] = useState<Account | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const saved = readAccount();
    if (saved && localStorage.getItem(SESSION)) setAccount(saved);
    setReady(true);
  }, []);
  const enter = (next: Account) => {
    localStorage.setItem(KEY, JSON.stringify(next));
    localStorage.setItem(SESSION, "1");
    setAccount(next);
  };
  const leave = () => {
    localStorage.removeItem(SESSION);
    setAccount(null);
  };
  if (!ready) return <Loading />;
  return account ? <Dashboard text={text} account={account} onSave={enter} onLeave={leave} /> : <Entrance text={text} onEnter={enter} />;
}

function Entrance({ text, onEnter }: { text: Text; onEnter: (account: Account) => void }) {
  const { t } = useShop();
  const signIn = useCheckedForm(async ({ email, password }) => {
    const saved = readAccount();
    if (!saved || saved.email !== email.toLowerCase() || saved.hash !== (await hashPassword(password, saved.salt))) throw new Error("No match");
    onEnter(saved);
  });
  const register = useCheckedForm(async ({ name, email, password }) => {
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    onEnter({ name, email: email.toLowerCase(), salt, hash: await hashPassword(password, salt) });
  });
  return (
    <>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <form {...signIn.form} className="panel grid gap-5">
          <div><h2 className="text-3xl!">{text.sign_in_heading}</h2><p className="mt-2 text-soft">{text.sign_in_text}</p></div>
          <Field name="email" type="email" label={text.email_label} errors={signIn.errors} autoComplete="email" />
          <Field name="password" type="password" label={text.password_label} errors={signIn.errors} autoComplete="current-password" />
          {signIn.state === "error" && <Notice tone="bad">{text.sign_in_error}</Notice>}
          <button className="btn btn-berry" disabled={signIn.state === "sending"}>{text.sign_in_button}</button>
        </form>
        <form {...register.form} className="grid gap-5 rounded-[2rem] bg-sky p-5 sm:p-9">
          <h2 className="text-3xl!">{text.register_heading}</h2>
          <Field name="name" label={text.name_label} errors={register.errors} autoComplete="name" />
          <Field name="email" type="email" label={text.email_label} errors={register.errors} autoComplete="email" />
          <Field name="password" type="password" label={text.password_label} errors={register.errors} autoComplete="new-password" />
          {register.state === "error" && <Notice tone="bad">{t("error_message")}</Notice>}
          <button className="btn btn-white" disabled={register.state === "sending"}>{text.register_button}</button>
        </form>
      </div>
      <p className="mt-6 text-soft">Your account and orders are kept in this browser on this device only.</p>
    </>
  );
}

function Dashboard({ text, account, onSave, onLeave }: { text: Text; account: Account; onSave: (a: Account) => void; onLeave: () => void }) {
  const { orders, wishes } = useShop();
  const [saved, setSaved] = useState(false);
  const { errors, form } = useCheckedForm(({ name, email }) => {
    onSave({ ...account, name, email: email.toLowerCase() });
    setSaved(true);
  });
  const columns = [["number", text.order_number_label], ["date", text.order_date_label], ["status", text.order_status_label], ["total", text.order_total_label]] as const;
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.500fr]">
      <form {...form} key={account.name + account.email} className="panel grid gap-5">
        <h2 className="text-3xl!">{text.profile_heading}</h2>
        <Field name="name" label={text.name_label} defaultValue={account.name} errors={errors} autoComplete="name" />
        <Field name="email" type="email" label={text.email_label} defaultValue={account.email} errors={errors} autoComplete="email" />
        {saved && <Notice tone="good">{text.saved_message}</Notice>}
        <button className="btn btn-berry">{text.save_button}</button>
        <button type="button" onClick={onLeave} className="link flex items-center gap-2 justify-self-center py-1"><LogOut className="size-4.5" aria-hidden />{text.sign_out_button}</button>
      </form>
      <div className="grid gap-6">
        <section className="rounded-[2rem] bg-sun p-5 sm:p-9">
          <h2 className="mb-4 text-3xl!">{text.orders_heading}</h2>
          {orders.length === 0 ? <p>{text.orders_empty}</p> : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead><tr>{columns.map(([key, label]) => <th key={key} scope="col" className="pr-4 pb-2">{label}</th>)}</tr></thead>
                <tbody>{orders.map((o) => <tr key={o.number} className="border-t-2 border-ink/15">{columns.map(([key]) => <td key={key} className="py-3 pr-4 whitespace-nowrap">{o[key]}</td>)}</tr>)}</tbody>
              </table>
            </div>
          )}
        </section>
        <section className="flex flex-wrap items-center justify-between gap-5 rounded-[2rem] bg-blush p-5 sm:p-9">
          <h2 className="flex items-center gap-3 text-3xl!"><Heart className="size-8 fill-berry text-berry" aria-hidden />{text.wishlist_heading} ({wishes.length})</h2>
          <Link href="/wishlist" className="btn btn-white">{text.wishlist_button}</Link>
        </section>
      </div>
    </div>
  );
}

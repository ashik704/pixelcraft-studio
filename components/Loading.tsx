"use client";
import { Art } from "./Art";
import { useShop } from "./ShopProvider";

export function Loading() {
  const { t } = useShop();
  return (
    <div role="status" className="wrap grid min-h-[50svh] place-content-center justify-items-center gap-4 py-16 font-display text-xl">
      <Art kind="teddy" className="bob w-32" />
      {t("loading_message")}
    </div>
  );
}

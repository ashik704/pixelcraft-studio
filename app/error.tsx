"use client";
import { Empty } from "@/components/Empty";
import { useShop } from "@/components/ShopProvider";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { t } = useShop();
  return (
    <div className="wrap pt-10 pb-28" role="alert">
      <Empty heading="h1" title={t("error_message")} kinds={["blocks", "elephant"]}>
        <button className="btn btn-berry" onClick={reset}>{t("retry_label")}</button>
      </Empty>
    </div>
  );
}

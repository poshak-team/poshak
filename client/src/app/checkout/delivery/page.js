import CheckoutBreadcrumb from "../_components/CheckoutBreadcrumb";
import DeliveryView from "./DeliveryView";

/*  Checkout steps are private, so they are not indexed. */
export const metadata = {
  title: { absolute: "Delivery Method | POSHAK" },
  description:
    "Choose standard or express delivery for your POSHAK order. We deliver across all major locations in Nepal.",
  robots: { index: false, follow: false },
};

export default function DeliveryPage() {
  return (
    <div className="w-full flex-1 bg-white font-[family-name:var(--font-inter)]">
      <main className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-[29px] md:px-10 xl:px-0">
        <CheckoutBreadcrumb current="Delivery" />
        <h1 className="sr-only">Choose your delivery method</h1>
        <DeliveryView />
      </main>
    </div>
  );
}
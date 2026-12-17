import CheckoutBreadcrumb from "../_components/CheckoutBreadcrumb";
import PaymentView from "./PaymentView";

/*   Checkout steps are private, so they are not indexed. */
export const metadata = {
  title: { absolute: "Payment Method | POSHAK" },
  description:
    "Choose how you want to pay for your POSHAK order: eSewa, Khalti, Fonepay or Cash on Delivery.",
  robots: { index: false, follow: false },
};

export default function PaymentPage() {
  return (
    <div className="w-full flex-1 bg-white font-[family-name:var(--font-inter)]">
      <main className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-[29px] md:px-10 xl:px-0">
        <CheckoutBreadcrumb current="Payment" />
        <PaymentView />
      </main>
    </div>
  );
}
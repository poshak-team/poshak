import CheckoutBreadcrumb from "../../_components/CheckoutBreadcrumb";
import PaymentView from "../PaymentView";

/*   This is a private, transactional page, so it is not indexed. */
export const metadata = {
  title: { absolute: "Payment Cancelled | POSHAK" },
  description: "Your payment was cancelled and your order has not been placed. Choose a payment method to try again.",
  robots: { index: false, follow: false },
};

export default function PaymentCancelledPage() {
  return (
    <div className="w-full flex-1 bg-white font-[family-name:var(--font-inter)]">
      <main className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-[29px] md:px-10 xl:px-0">
        <CheckoutBreadcrumb current="Payment" />
        <PaymentView cancelled />
      </main>
    </div>
  );
}
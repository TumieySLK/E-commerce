import { useSelector } from "react-redux";
import { selectAddress, selectItems, selectPayment } from "../store/checkoutSlice";
import { money } from "../utils/money";
import InfoSection from "../components/InfoSection";
import BagItem from "../components/BagItem";
import OrderSummary from "../components/OrderSummary";
import BackButton from "../components/BackButton";

/*
  Figma numbers used here
  Content-Frame : vertical flow, width 871px, gap 24px, left 102px, top 56px
  Total-Summary : width 243px
  Gap between content frame and summary ≈ 102px (summary left 1075 − frame right 973)
  Back button   : right-aligned under the summary (left 1207 + width 111 = summary right edge)
*/
export default function CheckoutPage() {
  const address = useSelector(selectAddress);
  const payment = useSelector(selectPayment);
  const items = useSelector(selectItems);

  const paymentLines = [
    `💳 ${payment.card}`,
    `🎁 ${money(payment.giftBalance)} gift card balance`,
    payment.billingSameAsShipping
      ? "☑ Billing address same as Shipping Address"
      : "☐ Billing address differs",
  ];

  return (
    <div className="flex flex-col gap-6 px-6 py-10 lg:flex-row lg:items-start lg:gap-8 xl:gap-[102px] xl:pl-[102px] xl:pr-6 xl:pt-[56px]">
      {/* Content-Frame */}
      <main className="flex w-full min-w-0 flex-col gap-6 lg:max-w-[871px] lg:flex-1">
        <InfoSection id="ship-h" title="Shipping address" lines={address.lines} />
        <InfoSection id="pay-h" title="Payment method" lines={paymentLines} />

        <section className="rounded-xl bg-white px-8 py-7" aria-labelledby="bag-h">
          <h2 id="bag-h" className="mb-4 text-[22px] font-bold uppercase tracking-[0.18em]">
            Review your bag
          </h2>
          {items.length ? (
            items.map((item) => <BagItem key={item.id} item={item} />)
          ) : (
            <p className="py-6 text-muted">Your bag is empty.</p>
          )}
        </section>
      </main>

      {/* Sidebar: summary on top, Back button right-aligned below it, 24px apart */}
      <aside className="order-first flex w-full shrink-0 flex-col gap-6 lg:order-none lg:sticky lg:top-6 lg:w-[243px]">
        <OrderSummary />
        <div className="flex justify-end">
          <BackButton />
        </div>
      </aside>
    </div>
  );
}
// Each section is its own white card, because the Content-Frame spaces them 24px apart
export default function InfoSection({ id, title, lines }) {
  return (
    <section className="rounded-xl bg-white px-8 py-7" aria-labelledby={id}>
      <h2 id={id} className="mb-4 text-[22px] font-bold uppercase tracking-[0.18em]">
        {title}
      </h2>
      <div className="flex items-start justify-between gap-4">
        <div className="text-[15px] leading-[1.8]">
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <button
          type="button"
          className="cursor-pointer rounded-lg border border-ink bg-white px-7 py-1.5 text-sm font-semibold hover:bg-page"
        >
          Change
        </button>
      </div>
    </section>
  );
}
import { useNavigate } from "react-router-dom";

// Figma: horizontal flow, hug 111x40, radius 11, border 1px #1A1F16, padding 8/24/8/24, gap 8
// Alignment is handled by the parent (justify-end) so it sits under the summary's right edge
export default function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      className="inline-flex cursor-pointer items-center gap-2 rounded-[11px] border border-ink bg-white px-6 py-2 text-sm font-semibold hover:bg-page"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor"
           strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 2 4 7l5 5" />
      </svg>
      Back
    </button>
  );
}

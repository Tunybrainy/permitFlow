import type { ComponentPropsWithoutRef } from "react";
import Mastercard from "../../assets/mastercard.png";
import Visa from "../../assets/visa.png";

// Types
type BillingDetails = {
  planName: string;
  monthlyAmount: string;
  nextBillingDate: string;
  seatsUsed: number;
  totalSeats: number;
};

type PaymentMethod = {
  id: string;
  brand: "Visa" | "Mastercard";
  last4: string;
  expiry: string;
  isDefault: boolean;
};

type BillingPanelProps = Omit<ComponentPropsWithoutRef<"section">, "children"> & {
  billingDetails: BillingDetails;
  paymentMethods: PaymentMethod;
  onManageSubscription: () => void;
  onViewUsageDetails: () => void;
  onAddPaymentMethod: () => void;
};

type CardBrandIconProps = {
  brand: string;
};

// Sub-components
const CardBrandIcon = ({ brand }: CardBrandIconProps) => {
  const logo = brand === "Visa" ? Visa : Mastercard;

  return (
    <img
      src={logo}
      alt={`${brand} logo`}
      className="h-6 w-auto"
    />
  );
};

export const BillingPanel = ({
  billingDetails,
  paymentMethods,
  onManageSubscription,
  onViewUsageDetails,
  onAddPaymentMethod,
  className = "",
  ...sectionProps
}: BillingPanelProps) => {
  const { planName, monthlyAmount, nextBillingDate, seatsUsed, totalSeats } =
    billingDetails;

  return (
    <section
      aria-labelledby="billing-heading"
      className={`space-y-6 ${className}`.trim()}
      {...sectionProps}
    >
      {/* Visual Hidden Heading for Document Outline Hierarchy */}
      <h2 id="billing-heading" className="sr-only">
        Billing & Subscription Settings
      </h2>

      {/* Subscription Summary Card */}
      <article className="rounded-2xl bg-linear-to-br from-indigo-600 to-indigo-800 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-widest uppercase backdrop-blur-xs">
              {planName}
            </span>
            <p className="mt-4 text-3xl font-extrabold sm:text-4xl">
              {monthlyAmount}
              <span className="text-lg font-medium opacity-70">/mo</span>
            </p>
            <p className="mt-1 text-sm font-medium italic opacity-80">
              Next billing date: <time dateTime="2026-12-01">{nextBillingDate}</time>
            </p>
          </div>

          <aside
            aria-label="Seat allocation"
            className="rounded-xl bg-white/10 p-4 backdrop-blur-xs sm:bg-transparent sm:p-0 sm:text-right"
          >
            <p className="text-xs font-semibold tracking-wide uppercase opacity-70">
              Seats Used
            </p>
            <p className="mt-0.5 text-2xl font-bold sm:text-xl">
              {seatsUsed} <span className="text-base font-normal opacity-80">/ {totalSeats}</span>
            </p>
          </aside>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:gap-4">
          <button
            type="button"
            onClick={onManageSubscription}
            className="w-full rounded-lg bg-white px-5 py-2.5 text-center text-sm font-bold text-indigo-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            Manage Subscription
          </button>
          <button
            type="button"
            onClick={onViewUsageDetails}
            className="w-full rounded-lg border border-white/30 px-5 py-2.5 text-center text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            Usage Details
          </button>
        </div>
      </article>

      {/* Payment Methods Section */}
      <section
        aria-labelledby="payment-methods-heading"
        className="rounded-2xl border border-slate-200/80 bg-white shadow-xs"
      >
        <header className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h3
            id="payment-methods-heading"
            className="text-sm font-bold text-slate-900"
          >
            Payment Methods
          </h3>
          <button
            type="button"
            onClick={onAddPaymentMethod}
            className="rounded-md px-2 py-1 text-xs font-bold text-indigo-600 transition-colors hover:text-indigo-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            + Add New<span className="sr-only"> payment method</span>
          </button>
        </header>

        <ul className="divide-y divide-slate-100 p-6" role="list">
          {paymentMethods.map((method) => (
            <li
              key={method.id}
              className="flex flex-col gap-3 py-2 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <CardBrandIcon brand={method.brand} />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {method.brand} ending in {method.last4}
                  </p>
                  <p className="text-xs text-slate-500">
                    Expires {method.expiry}
                  </p>
                </div>
              </div>

              {method.isDefault && (
                <span className="inline-flex w-fit items-center rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700 uppercase">
                  Default
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
};
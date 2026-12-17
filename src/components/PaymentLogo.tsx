import type { Payment } from "@/content/payments";

/** The company's official logo on a white plate, or a plain icon until its file is added to src/assets/payments. */
const PaymentLogo = ({ payment: p, plate = "h-7 w-12 p-1", icon }: { payment: Payment; plate?: string; icon: string }) =>
  p.logo ? (
    <span className={`inline-flex shrink-0 items-center justify-center rounded bg-white ${plate}`}>
      <img src={p.logo} alt="" className="h-full w-full object-contain" />
    </span>
  ) : (
    <p.icon className={`shrink-0 ${icon}`} aria-hidden />
  );

export default PaymentLogo;

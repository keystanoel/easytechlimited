import { CheckCircle2 } from "lucide-react";

const CheckList = ({ items, className = "" }: { items: string[]; className?: string }) => (
  <ul className={`space-y-2.5 ${className}`}>
    {items.map((b) => (
      <li key={b} className="flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden />
        <span>{b}</span>
      </li>
    ))}
  </ul>
);

export default CheckList;

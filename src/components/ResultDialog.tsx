import { useEffect, useRef, type ReactNode } from "react";
import { Check, X } from "lucide-react";

type Props = { ok: boolean; title: string; children: ReactNode; actions: ReactNode; onClose: () => void };

/** The pop-up shown after every attempt to send. The native dialog handles focus and the Escape key. */
const ResultDialog = ({ ok, title, children, actions, onClose }: Props) => {
  const ref = useRef<HTMLDialogElement>(null);
  const Icon = ok ? Check : X;

  useEffect(() => {
    const d = ref.current;
    if (!d || d.open) return;
    if (typeof d.showModal === "function") d.showModal();
    else d.setAttribute("open", "");
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="result-title"
      aria-describedby="result-text"
      className="sent-dialog m-auto w-[calc(100%-2.5rem)] max-w-md rounded-2xl bg-white p-0 text-ink shadow-2xl"
    >
      <div className="p-7 text-center sm:p-8">
        <span className={`sent-tick mx-auto flex h-16 w-16 items-center justify-center rounded-full ${ok ? "bg-green-600" : "bg-red-600"}`}>
          <Icon size={32} strokeWidth={3} className="text-white" aria-hidden />
        </span>
        <h2 id="result-title" className="mt-6 text-2xl font-bold">{title}</h2>
        <div id="result-text" className="mt-3 text-muted break-words">{children}</div>
        <div className="mt-7 grid gap-3">{actions}</div>
      </div>
    </dialog>
  );
};

export default ResultDialog;

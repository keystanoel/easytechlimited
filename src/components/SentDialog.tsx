import { useEffect, useRef } from "react";
import { Check } from "lucide-react";

type Props = { name: string; email: string; onClose: () => void };

/** The "Message sent" pop-up. The native dialog handles focus and the Escape key. */
const SentDialog = ({ name, email, onClose }: Props) => {
  const ref = useRef<HTMLDialogElement>(null);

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
      aria-labelledby="sent-title"
      aria-describedby="sent-text"
      className="sent-dialog m-auto w-[calc(100%-2.5rem)] max-w-md rounded-2xl bg-white p-0 text-ink shadow-2xl"
    >
      <div className="p-8 text-center">
        <span className="sent-tick mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-600">
          <Check size={32} strokeWidth={3} className="text-white" aria-hidden />
        </span>
        <h2 id="sent-title" className="mt-6 text-2xl font-bold">Message sent</h2>
        <p id="sent-text" className="mt-3 text-muted break-words">
          Thank you, {name}. We've got your message and will reply to <strong className="font-semibold text-ink">{email}</strong>.
        </p>
        <button type="button" onClick={onClose} className="btn-primary mt-7 w-full">Done</button>
      </div>
    </dialog>
  );
};

export default SentDialog;

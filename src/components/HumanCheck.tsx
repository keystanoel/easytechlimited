import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { AlertCircle } from "lucide-react";
import { company } from "@/content/company";

type Props = { error?: string; onToken: (token: string) => void; onUnavailable: () => void };
export type HumanCheckHandle = { reset: () => void };

/** The "I am human" box that Web3Forms requires when hCaptcha is switched on for the form. */
const HumanCheck = forwardRef<HumanCheckHandle, Props>(({ error, onToken, onUnavailable }, ref) => {
  const box = useRef<HTMLDivElement>(null);
  const captcha = useRef<HCaptcha>(null);
  const [size, setSize] = useState<"normal" | "compact" | null>(null);

  // Only in the browser, once we know how much room there is: the normal box is 303px wide.
  useEffect(() => setSize((box.current?.clientWidth ?? 320) >= 303 ? "normal" : "compact"), []);
  useImperativeHandle(ref, () => ({ reset: () => captcha.current?.resetCaptcha() }));

  return (
    <div>
      <div ref={box} className="min-h-[78px]">
        {size && (
          <HCaptcha
            ref={captcha}
            sitekey={company.hcaptchaSiteKey}
            size={size}
            reCaptchaCompat={false}
            onVerify={(token: string) => onToken(token)}
            onExpire={() => onToken("")}
            onError={(code: string) => {
              onToken("");
              console.error("hCaptcha:", code);
              if (code === "script-error" || code === "network-error") onUnavailable();
            }}
          />
        )}
      </div>
      <div role="alert">
        {error && (
          <p className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
            <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden />{error}
          </p>
        )}
      </div>
    </div>
  );
});
HumanCheck.displayName = "HumanCheck";

export default HumanCheck;

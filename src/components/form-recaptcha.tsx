"use client";

import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { RECAPTCHA_ENABLED, RECAPTCHA_SITE_KEY } from "@/lib/captcha";

export type FormRecaptchaRef = {
  reset: () => void;
};

type FormRecaptchaProps = {
  onToken: (token: string | null) => void;
  /** `compact` fits narrow side columns better */
  size?: "compact" | "normal";
  /** `left` = align widget to start (e.g. contact form); default `center` (hero) */
  align?: "center" | "left";
};

/**
 * Google reCAPTCHA v2 checkbox. If `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` is unset,
 * shows a notice; forms can still submit (local testing).
 */
export const FormRecaptcha = forwardRef<FormRecaptchaRef, FormRecaptchaProps>(
  function FormRecaptcha({ onToken, size = "normal", align = "center" }, ref) {
    const innerRef = useRef<ReCAPTCHA>(null);

    const reset = useCallback(() => {
      onToken(null);
      innerRef.current?.reset();
    }, [onToken]);

    useImperativeHandle(
      ref,
      () => ({
        reset,
      }),
      [reset],
    );

    const handleChange = useCallback(
      (token: string | null) => onToken(token),
      [onToken],
    );

    if (!RECAPTCHA_ENABLED) {
      return (
        <div className="rounded-lg border border-amber-200/80 bg-amber-50/90 px-3 py-2 text-center text-xs text-amber-950 sm:text-left">
          <p className="font-semibold">reCAPTCHA not configured</p>
          <p className="mt-0.5 text-amber-900/80">
            Add{" "}
            <code className="rounded bg-amber-100/80 px-1 py-0.5 text-[0.7rem]">
              NEXT_PUBLIC_RECAPTCHA_SITE_KEY
            </code>{" "}
            (Google reCAPTCHA v2 site key). Forms still work for local testing.
          </p>
        </div>
      );
    }

    const outerAlign =
      align === "left"
        ? "items-start justify-start"
        : "items-center justify-center";
    const innerJustify = align === "left" ? "justify-start" : "justify-center";

    return (
      <div
        className={`flex w-full flex-col ${outerAlign}`}
        data-recaptcha-box
      >
        <div
          className={
            size === "compact"
              ? `inline-flex max-w-full ${innerJustify}`
              : `inline-flex w-full max-w-full ${innerJustify}`
          }
        >
          <ReCAPTCHA
            ref={innerRef}
            sitekey={RECAPTCHA_SITE_KEY}
            onChange={handleChange}
            theme="light"
            size={size}
          />
        </div>
      </div>
    );
  },
);

FormRecaptcha.displayName = "FormRecaptcha";

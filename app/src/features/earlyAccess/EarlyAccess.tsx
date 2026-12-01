"use client";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { WaitlistButton } from "../downloadSona/DownloadSona";
import styles from "./EarlyAccess.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormStatus = "idle" | "error" | "submitting" | "success";

const TAP_SLOP_PX = 12;

export const EarlyAccess = () => {
  const messageId = useId();
  const emailId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const isSubmittingRef = useRef(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmittingRef.current || status === "submitting" || status === "success") {
      return;
    }

    const active = document.activeElement;
    if (active instanceof HTMLElement && event.currentTarget.contains(active)) {
      active.blur();
    }

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setStatus("error");
      setErrorMessage("Enter your email");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus("error");
      setErrorMessage("Enter a valid email");
      return;
    }

    isSubmittingRef.current = true;
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      if (!response.ok) {
        setStatus("error");
        setErrorMessage("Something went wrong. Try again.");
        return;
      }

      setEmail("");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Try again.");
    } finally {
      isSubmittingRef.current = false;
    }
  };

  useEffect(() => {
    const form = formRef.current;
    const button = form?.querySelector("button");
    if (!form || !button) {
      return;
    }

    let startX = 0;
    let startY = 0;
    let tracking = false;

    const onTouchStart = (event: TouchEvent) => {
      if (button.disabled || event.touches.length !== 1) {
        tracking = false;
        return;
      }

      const touch = event.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      tracking = true;
      // Keep iOS from spending this tap on blur, keyboard dismiss, or the
      // backdrop-filter hit target. The click that would follow is dropped.
      event.preventDefault();
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!tracking) {
        return;
      }
      tracking = false;

      if (button.disabled) {
        return;
      }

      const touch = event.changedTouches[0];
      if (!touch) {
        return;
      }

      const moved = Math.hypot(touch.clientX - startX, touch.clientY - startY);
      if (moved > TAP_SLOP_PX) {
        return;
      }

      event.preventDefault();
      form.requestSubmit(button);
    };

    const onTouchCancel = () => {
      tracking = false;
    };

    button.addEventListener("touchstart", onTouchStart, { passive: false });
    button.addEventListener("touchend", onTouchEnd, { passive: false });
    button.addEventListener("touchcancel", onTouchCancel);

    return () => {
      button.removeEventListener("touchstart", onTouchStart);
      button.removeEventListener("touchend", onTouchEnd);
      button.removeEventListener("touchcancel", onTouchCancel);
    };
  }, []);

  useEffect(() => {
    if (status !== "success") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setStatus("idle");
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const isSuccess = status === "success";
  const isError = status === "error";
  const isSubmitting = status === "submitting";
  const isLocked = isSuccess || isSubmitting;

  return (
    <form ref={formRef} className={styles.form} noValidate onSubmit={handleSubmit}>
      <div className={styles.form__row}>
        <label htmlFor={emailId} className={styles.form__label}>
          Email
        </label>
        <input
          id={emailId}
          type="email"
          name="email"
          placeholder="Enter your email"
          className={`${styles.form__input} ${isError ? styles.form__input_error : ""}`}
          value={email}
          disabled={isLocked}
          aria-invalid={isError}
          aria-describedby={isError || isSuccess ? messageId : undefined}
          onChange={(event) => handleEmailChange(event.target.value)}
        />
        <WaitlistButton
          appearance="blue"
          className={styles.form__button}
          disabled={isLocked}
        />
      </div>
      {isError && (
        <p id={messageId} className={styles.form__error} role="alert">
          {errorMessage}
        </p>
      )}
      {isSuccess && (
        <output id={messageId} className={styles.form__success}>
          You're on the list. We'll email you when access opens.
        </output>
      )}
    </form>
  );
};

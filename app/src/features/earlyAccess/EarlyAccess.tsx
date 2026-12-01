"use client";
import { type FormEvent, useEffect, useId, useState } from "react";
import { WaitlistButton } from "../downloadSona/DownloadSona";
import styles from "./EarlyAccess.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormStatus = "idle" | "error" | "submitting" | "success";

export const EarlyAccess = () => {
  const messageId = useId();
  const emailId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "submitting" || status === "success") {
      return;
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
    }
  };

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
    <form className={styles.form} noValidate onSubmit={handleSubmit}>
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

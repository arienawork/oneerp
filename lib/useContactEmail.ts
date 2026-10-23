"use client";

import { useRef, useState } from "react";
import { sendContactEmail } from "@/lib/emailjs";

export function useContactEmail() {
  const sendingRef = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function send(params: Record<string, string>) {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setError("");
    setStatus("sending");
    try {
      await sendContactEmail(params);
      setStatus("success");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The email could not be sent.");
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  }

  return { send, status, error };
}

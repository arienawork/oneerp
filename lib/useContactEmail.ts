"use client";

import { useRef, useState } from "react";
import { sendContactEmail } from "@/lib/emailjs";

export function useContactEmail() {
  const sendingRef = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function send(params: Record<string, string>) {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setStatus("sending");
    try {
      await sendContactEmail(params);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  }

  return { send, status };
}

"use client";

import { useState } from "react";

export default function CopyEmail({ email }) {
  const [label, setLabel] = useState("Copy");

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const t = document.createElement("textarea");
        t.value = email;
        document.body.appendChild(t);
        t.select();
        document.execCommand("copy");
        document.body.removeChild(t);
      }
    } catch {}
    setLabel("Copied");
    setTimeout(() => setLabel("Copy"), 1600);
  }

  return (
    <button className="btn" onClick={copy} type="button">
      {label}
    </button>
  );
}

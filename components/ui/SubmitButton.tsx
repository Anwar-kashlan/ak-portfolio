"use client";
import { useFormStatus } from "react-dom";
import Spinner from "./Spinner";

/** Submit button for <form action={...}>: shows a spinner and disables itself while the action runs. */
export default function SubmitButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} aria-busy={pending} className={`inline-flex items-center justify-center gap-2 disabled:cursor-wait disabled:opacity-70 ${className}`}>
      {pending && <Spinner />}{children}
    </button>
  );
}

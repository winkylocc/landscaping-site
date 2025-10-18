import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function Button({ variant="primary", className="", ...props }: Props) {
  const base = "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition shadow-sm focus:outline-none focus-visible:ring";
  const styles = variant === "primary"
    ? "bg-brand text-white hover:bg-brand-dark focus-visible:ring-brand/50"
    : "bg-white text-brand border border-brand hover:bg-brand/5 focus-visible:ring-brand/50";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
}

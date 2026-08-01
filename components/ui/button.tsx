import { ButtonHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md";

export function buttonStyles(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
) {
  return clsx(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
    size === "md" ? "px-5 py-2.5 text-sm" : "px-3.5 py-1.5 text-xs",
    variant === "primary" &&
      "bg-accent text-white shadow-soft hover:brightness-110 active:brightness-95",
    variant === "secondary" &&
      "border border-border bg-surface text-text-primary hover:bg-surface-2",
    variant === "ghost" && "text-text-secondary hover:text-text-primary",
    className
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

// Для настоящих <button> (действия, формы, модалки).
// Для ссылок используйте <Link className={buttonStyles(...)}> — вкладывать <a> в <button> нельзя.
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button ref={ref} className={buttonStyles(variant, size, className)} {...props} />
    );
  }
);
Button.displayName = "Button";

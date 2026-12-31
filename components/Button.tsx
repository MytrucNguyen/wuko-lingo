import Link from "next/link";
import type { ReactNode, MouseEventHandler } from "react";

type Variant = "primary" | "ghost" | "cta" | "destructive" | "bare";

type Props = {
  variant?: Variant;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
  dataState?: string;
  // Looks and acts disabled but stays focusable. Use it when the button the
  // person just pressed is the one being switched off: a real `disabled`
  // there throws keyboard focus back to the top of the page.
  ariaDisabled?: boolean;
  ariaPressed?: boolean;
};

const variantClass: Record<Variant, string> = {
  primary: "btn btn-primary",
  ghost: "btn btn-ghost",
  cta: "cta-btn",
  destructive: "btn btn-destructive",
  bare: "",
};

export function Button({
  variant = "primary",
  href,
  onClick,
  children,
  className = "",
  disabled = false,
  type = "button",
  ariaLabel,
  dataState,
  ariaDisabled,
  ariaPressed,
}: Props) {
  const classes = `${variantClass[variant]} ${className}`.trim();

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("#");
    if (isExternal) {
      return (
        <a href={href} className={classes} aria-label={ariaLabel}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={ariaDisabled ? undefined : onClick}
      disabled={disabled}
      aria-disabled={ariaDisabled || undefined}
      aria-pressed={ariaPressed}
      aria-label={ariaLabel}
      data-state={dataState}
      className={classes}
    >
      {children}
    </button>
  );
}

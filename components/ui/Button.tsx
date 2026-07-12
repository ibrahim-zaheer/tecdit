import Link from "next/link";
import { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

interface BaseButtonProps {
  variant?: "primary" | "secondary" | "link";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
}

type ButtonProps = BaseButtonProps & ButtonHTMLAttributes<HTMLButtonElement>;
type AnchorProps = BaseButtonProps & AnchorHTMLAttributes<HTMLAnchorElement>;

export default function Button(props: ButtonProps | AnchorProps) {
  const { variant = "primary", size = "md", className = "", href, ...rest } = props;

  const baseStyles = "inline-flex items-center justify-center font-heading font-semibold rounded-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 active:scale-98 cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary: "bg-teal-600 text-white hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-700 shadow-sm shadow-teal-900/10 hover:shadow-teal-900/20",
    secondary: "border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900 bg-transparent",
    link: "text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 underline-offset-4 hover:underline p-0 bg-transparent rounded-none",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3 text-base",
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${variant !== "link" ? sizes[size] : ""} ${className}`;

  if (href) {
    // If it's an external link, render normal a, else next/link
    const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    const anchorProps = rest as AnchorProps;

    if (isExternal) {
      return (
        <a href={href} className={combinedStyles} {...anchorProps}>
          {anchorProps.children}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedStyles} {...(rest as any)}>
        {anchorProps.children}
      </Link>
    );
  }

  const buttonProps = rest as ButtonProps;
  return (
    <button className={combinedStyles} {...buttonProps}>
      {buttonProps.children}
    </button>
  );
}

import React from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "dark-outline" | "bronze";
  size?: "sm" | "md" | "lg";
  href?: string;
  showArrow?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  href,
  showArrow = false,
  isLoading = false,
  fullWidth = false,
  children,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-sans font-medium uppercase tracking-[0.12em] rounded-[2px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F58C1F] disabled:opacity-50 disabled:pointer-events-none select-none";

  const sizeStyles = {
    sm: "px-4 py-2 text-[11px] gap-2",
    md: "px-6 py-3 text-xs gap-2.5",
    lg: "px-7 py-3.5 text-xs gap-2.5",
  };

  const variantStyles = {
    primary: "bg-[#0A1936] text-[#F7F7FA] hover:bg-[#16336B] border border-[#0A1936]",
    outline:
      "bg-transparent text-[#0A1936] border border-[#0A1936]/35 hover:border-[#0A1936] hover:bg-[#0A1936] hover:text-[#F7F7FA]",
    "dark-outline":
      "bg-transparent text-[#F7F7FA] border border-[#F7F7FA]/30 hover:border-[#F58C1F] hover:text-[#F58C1F]",
    bronze:
      "bg-[#F58C1F] text-[#0A1936] font-semibold hover:bg-[#FFA142] border border-[#F58C1F]",
  };

  const widthStyle = fullWidth ? "w-full" : "";
  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`;

  const content = (
    <>
      {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />}
      <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
        {children}
      </span>
      {showArrow && !isLoading && (
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${combinedClasses} group`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={`${combinedClasses} group`}
      disabled={disabled || isLoading}
      {...props}
    >
      {content}
    </button>
  );
};

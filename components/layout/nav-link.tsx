"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/constants";

interface NavLinkProps extends NavItem {
  className?: string;
  onClick?: () => void;
  variant?: "desktop" | "mobile";
}

export function NavLink({
  label,
  href,
  className,
  onClick,
  variant = "desktop",
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  if (variant === "mobile") {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          "flex items-center py-3 text-base font-medium transition-colors",
          "border-b border-border/50",
          isActive
            ? "text-primary font-semibold"
            : "text-foreground hover:text-primary",
          className
        )}
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "relative py-1 text-sm font-medium transition-colors duration-200",
        "link-underline",
        isActive
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground",
        className
      )}
    >
      {label}
    </Link>
  );
}

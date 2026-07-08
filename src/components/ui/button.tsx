import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "subtle";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-300 select-none disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-contrast px-6 h-11 hover:bg-accent-strong hover:shadow-[0_0_24px_var(--glow)]",
  ghost:
    "border border-line-strong text-fg px-6 h-11 hover:border-accent hover:text-accent",
  subtle: "text-muted hover:text-fg px-3 h-9",
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return <button className={cn(base, variants[variant], className)} {...props} />;
}

interface ButtonLinkProps extends React.ComponentProps<typeof Link> {
  variant?: Variant;
  external?: boolean;
}

export function ButtonLink({ variant = "primary", className, external, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(base, variants[variant], className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}

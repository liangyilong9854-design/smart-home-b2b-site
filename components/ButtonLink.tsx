import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  const styles = {
    primary: "bg-blue-700 text-white hover:bg-blue-800",
    secondary: "bg-white text-blue-800 ring-1 ring-blue-200 hover:bg-blue-50",
    ghost: "text-blue-800 hover:bg-blue-50"
  };

  return (
    <Link
      href={href}
      className={`focus-ring inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}

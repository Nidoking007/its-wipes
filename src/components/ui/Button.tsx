import type { ButtonHTMLAttributes, ReactNode } from "react";
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: "primary" | "secondary" | "text"; children: ReactNode }
export function Button({ variant = "primary", className = "", ...props }: Props) { return <button className={`button button--${variant} ${className}`} {...props} />; }

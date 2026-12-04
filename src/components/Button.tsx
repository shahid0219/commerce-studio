import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'icon'
export type ButtonSize = 'sm' | 'md' | 'lg'

const variants: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  icon: 'btn-icon',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'btn-sm',
  md: 'btn-md',
  lg: 'btn-lg',
}

type SharedProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

type ButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={`${variants[variant]} ${size !== 'sm' || variant !== 'icon' ? sizes[size] : ''} ${className}`} {...rest}>
      {children}
    </button>
  )
}

type ButtonLinkProps = SharedProps & {
  to: string
  ariaLabel?: string
  id?: string
}

export function ButtonLink({ to, variant = 'primary', size = 'md', className = '', children, ariaLabel, id }: ButtonLinkProps) {
  return (
    <Link
      to={to}
      id={id}
      aria-label={ariaLabel}
      className={`${variants[variant]} ${variant === 'icon' ? '' : sizes[size]} ${className}`}
    >
      {children}
    </Link>
  )
}

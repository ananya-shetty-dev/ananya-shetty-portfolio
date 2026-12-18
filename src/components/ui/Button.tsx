import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'ghost'
type Size = 'md' | 'sm'

const classes = (variant: Variant, size: Size) =>
  ['btn', variant === 'ghost' && 'ghost', size === 'sm' && 'sm'].filter(Boolean).join(' ')

interface Options { variant?: Variant; size?: Size }

export function Button({ variant = 'primary', size = 'md', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & Options) {
  return <button className={classes(variant, size)} {...props} />
}

export function ButtonLink({ variant = 'primary', size = 'md', ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & Options) {
  return <a className={classes(variant, size)} {...props} />
}

import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '../../lib/utils'
import { hapticLight } from '../../lib/telegram'

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

const variants = {
  primary: 'btn-gradient font-semibold',
  secondary: 'bg-surface-elevated text-tg-text border border-border-subtle',
  ghost: 'bg-transparent text-tg-link',
  outline: 'bg-transparent text-tg-text border border-border-subtle hover:border-tg-button/40',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-xl',
  md: 'px-4 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3.5 text-base rounded-2xl font-semibold',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  children,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all',
        variants[variant],
        sizes[size],
        className,
      )}
      onClick={(e) => {
        hapticLight()
        onClick?.(e)
      }}
      {...props}
    >
      {children}
    </motion.button>
  )
}

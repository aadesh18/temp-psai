
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.97] hover:scale-[1.02] touch-manipulation select-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg hover:shadow-primary/20",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-md hover:shadow-lg",
        outline:
          "border-2 border-primary/30 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm hover:bg-primary/5 hover:border-primary/50 dark:hover:bg-slate-700 dark:hover:border-slate-600 hover:text-primary dark:hover:text-gray-100 shadow-sm hover:shadow-md text-gray-700 dark:text-gray-300",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-md hover:shadow-lg",
        ghost: "hover:bg-primary/10 dark:hover:bg-slate-800/80 hover:text-primary dark:hover:text-gray-100 backdrop-blur-sm text-gray-700 dark:text-gray-300",
        link: "text-primary hover:text-primary/90 underline-offset-4 hover:underline",
        premium: "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/90 hover:to-primary/80 shadow-lg hover:shadow-xl hover:shadow-primary/30",
        gradient: "bg-gradient-to-r from-primary to-accent text-primary-foreground hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl",
        glass: "bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl border-2 border-primary/20 dark:border-slate-700/50 hover:bg-white/70 hover:border-primary/30 dark:hover:bg-slate-700/70 shadow-md hover:shadow-lg",
      },
      size: {
        default: "h-10 sm:h-12 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base",
        sm: "h-8 sm:h-9 rounded-md sm:rounded-lg px-3 sm:px-4 text-xs sm:text-sm",
        lg: "h-12 sm:h-14 rounded-lg sm:rounded-xl px-6 sm:px-8 text-sm sm:text-base",
        icon: "h-10 w-10 sm:h-12 sm:w-12",
        xs: "h-7 sm:h-8 rounded-md sm:rounded-lg px-2 sm:px-3 text-xs",
        xl: "h-14 sm:h-16 rounded-xl sm:rounded-2xl px-8 sm:px-10 text-base sm:text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

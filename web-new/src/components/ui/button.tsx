import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-primary/50",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/50",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground focus-visible:ring-accent/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-secondary/50",
        ghost: "hover:bg-accent hover:text-accent-foreground focus-visible:ring-accent/50",
        link: "text-primary underline-offset-4 hover:underline focus-visible:ring-primary/50",
        cta:
          "bg-cta text-cta-foreground hover:bg-cta-hover focus-visible:ring-cta/50 shadow-sm shadow-cta/25",
        glass:
          "bg-white/60 border border-white/40 hover:bg-white/80 focus-visible:ring-white/50 backdrop-blur-sm",
        "glass-dark":
          "bg-white/10 border border-white/20 hover:bg-white/15 focus-visible:ring-white/40 backdrop-blur-md text-foreground",
        electric:
          "bg-gradient-to-b from-electric to-cyan-500 text-navy font-semibold shadow-sm shadow-electric/25 hover:from-electric/90 hover:to-cyan-500/90 hover:ring-2 hover:ring-electric/40",
        navy:
          "bg-navy text-white font-semibold hover:bg-navy/90 hover:ring-2 hover:ring-white/10 focus-visible:ring-white/40",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        xl: "h-12 rounded-lg px-10 text-base",
        icon: "h-10 w-10",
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

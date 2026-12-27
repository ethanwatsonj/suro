import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent text-sm leading-tight font-normal whitespace-nowrap transition-colors duration-[120ms] ease-out outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[15px]",
  {
    variants: {
      variant: {
        default:
          "bg-primary font-medium text-primary-foreground hover:bg-primary/82",
        solid:
          "bg-ds-neutral-1000 font-medium text-ds-neutral-100 hover:bg-ds-neutral-900 dark:bg-ds-neutral-100 dark:text-ds-neutral-1000 dark:hover:bg-ds-neutral-200",
        secondary:
          "border-input bg-secondary text-secondary-foreground hover:bg-accent aria-expanded:bg-accent",
        outline:
          "border-input bg-transparent text-foreground hover:bg-accent aria-expanded:bg-accent",
        ghost: "text-foreground hover:bg-accent aria-expanded:bg-accent",
        destructive:
          "border-input bg-secondary text-destructive hover:bg-accent focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
        link: "text-interactive underline-offset-4 hover:underline",
      },
      size: {
        default: "h-[27px] gap-1.5 px-2.5",
        xs: "h-6 gap-1 px-2",
        sm: "h-[25px] gap-1.5 px-2",
        lg: "h-8 gap-1.5 px-3",
        icon: "size-[27px]",
        "icon-xs": "size-6",
        "icon-sm": "size-6",
        "icon-lg": "size-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

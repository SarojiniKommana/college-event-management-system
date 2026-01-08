import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";

import { cn } from "@/lib/utils";

export const ToastProvider = ToastPrimitives.Provider;

// Basic styled Toast components (small helpers)
const StyledToast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Root
    ref={ref}
    className={cn(
      "group pointer-events-auto relative flex w-full max-w-md rounded-md border bg-popover p-4 shadow-lg",
      className
    )}
    {...props}
  />
));
StyledToast.displayName = "Toast";

export { StyledToast as Toast };

const StyledTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title ref={ref} className={cn("text-sm font-semibold", className)} {...props} />
));
StyledTitle.displayName = "ToastTitle";

export { StyledTitle as ToastTitle };

const StyledDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
StyledDescription.displayName = "ToastDescription";

export { StyledDescription as ToastDescription };

const StyledClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close ref={ref} className={cn("absolute right-2 top-2 p-1", className)} {...props} />
));
StyledClose.displayName = "ToastClose";

export { StyledClose as ToastClose };

const StyledViewport = (props: React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>) => (
  <ToastPrimitives.Viewport
    className={cn(
      "fixed bottom-6 right-6 z-50 flex w-[var(--radix-toast-width)] max-w-[95vw] flex-col gap-2"
    )}
    {...props}
  />
);

export { StyledViewport as ToastViewport };

export type ToastProps = React.ComponentProps<typeof StyledToast>;
export type ToastActionElement = React.ReactElement | null;

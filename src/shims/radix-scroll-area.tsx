import * as React from "react";

// Minimal no-op shim for @radix-ui/react-scroll-area to avoid runtime crashes
// Provides the named exports used by shadcn components: Root, Viewport, Scrollbar, Thumb, Corner

export const Root = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={className} {...props}>{children}</div>
  )
);
Root.displayName = "ScrollAreaRootShim";

export const Viewport = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={className} {...props}>{children}</div>
  )
);
Viewport.displayName = "ScrollAreaViewportShim";

export const Scrollbar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={className} {...props}>{children}</div>
  )
);
Scrollbar.displayName = "ScrollAreaScrollbarShim";

export const Thumb = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={className} {...props}>{children}</div>
  )
);
Thumb.displayName = "ScrollAreaThumbShim";

export const Corner = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={className} {...props}>{children}</div>
  )
);
Corner.displayName = "ScrollAreaCornerShim";

export default {
  Root,
  Viewport,
  Scrollbar,
  Thumb,
  Corner,
};
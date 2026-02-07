"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const skeletonVariants = cva(
  "animate-pulse bg-gray-200",
  {
    variants: {
      variant: {
        text: "rounded",
        circular: "rounded-full",
        rectangular: "rounded-md",
      },
    },
    defaultVariants: {
      variant: "rectangular",
    },
  }
);

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {
  width?: string | number;
  height?: string | number;
  animate?: boolean;
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      className,
      variant,
      width,
      height,
      animate = true,
      style,
      ...props
    },
    ref
  ) => {
    const styles: React.CSSProperties = {
      ...style,
      width: typeof width === "number" ? `${width}px` : width,
      height: typeof height === "number" ? `${height}px` : height,
    };

    return (
      <div
        ref={ref}
        className={cn(
          skeletonVariants({ variant }),
          !animate && "animate-none",
          className
        )}
        style={styles}
        aria-hidden="true"
        {...props}
      />
    );
  }
);

Skeleton.displayName = "Skeleton";

// Convenience components for common patterns
const SkeletonText = React.forwardRef<
  HTMLDivElement,
  Omit<SkeletonProps, "variant">
>(({ className, height = "1rem", ...props }, ref) => (
  <Skeleton
    ref={ref}
    variant="text"
    height={height}
    className={cn("w-full", className)}
    {...props}
  />
));
SkeletonText.displayName = "SkeletonText";

const SkeletonCircle = React.forwardRef<
  HTMLDivElement,
  Omit<SkeletonProps, "variant" | "width" | "height"> & { size?: number }
>(({ className, size = 40, ...props }, ref) => (
  <Skeleton
    ref={ref}
    variant="circular"
    width={size}
    height={size}
    className={className}
    {...props}
  />
));
SkeletonCircle.displayName = "SkeletonCircle";

const SkeletonCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-md border border-gray-200 bg-white p-4 shadow-card",
      className
    )}
    {...props}
  >
    <div className="flex items-center space-x-3">
      <SkeletonCircle size={40} />
      <div className="flex-1 space-y-2">
        <SkeletonText width="60%" />
        <SkeletonText width="40%" height="0.75rem" />
      </div>
    </div>
  </div>
));
SkeletonCard.displayName = "SkeletonCard";

export { Skeleton, SkeletonText, SkeletonCircle, SkeletonCard };

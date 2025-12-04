import * as React from "react";

export const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={`border rounded-md px-3 py-2 w-full h-32 resize-none ${className}`}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";

import * as React from "react";

export const Button = ({ className = "", ...props }) => {
  return (
    <button
      className={`px-4 py-2 bg-black text-white rounded-md hover:opacity-80 ${className}`}
      {...props}
    />
  );
};

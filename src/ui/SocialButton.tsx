import React from "react";
import clsx from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  provider: "google" | "facebook" | "apple" | string;
  children?: React.ReactNode;
};

export default function SocialButton({
  provider,
  children,
  className,
  ...rest
}: Props) {
  return (
    <button
      {...rest}
      className={clsx(
        "py-2 px-3 rounded border flex items-center justify-center text-sm",
        className
      )}
      aria-label={`Sign in with ${provider}`}
    >
      <span className="sr-only">Sign in with {provider}</span>
      {/* A simple provider initial glyph — replace with brand icons in production */}
      <span className="text-blue-500 mr-2 font-medium uppercase">
        {provider[0]}
      </span>
      <span className="truncate">{children}</span>
    </button>
  );
}

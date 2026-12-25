import type { ReactNode } from "react";

export function EditorialContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10 ${className}`}
    >
      {children}
    </div>
  );
}

export function EditorialGrid({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-4 gap-x-4 gap-y-6 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:gap-x-8 ${className}`}
    >
      {children}
    </div>
  );
}

export function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-7xl ${className}`}>{children}</div>;
}

export function Section({ className = "", children }) {
  return <section className={`space-y-4 ${className}`}>{children}</section>;
}

export function Grid({ className = "", children }) {
  return <div className={`grid gap-4 ${className}`}>{children}</div>;
}

/** The Q of the logo, in theme colors. The same drawing as `app/icon.svg`. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className}>
      <path
        className="fill-fg"
        d="M11.1308 14.1635 A7.25 7.25 0 1 1 13.4669 12.2086 L11.7028 10.0035 A4.55 4.55 0 1 0 9.3941 11.9926Z"
      />
      <path className="fill-accent" d="M8.3 10H11.2L15.6 15.5H12.7Z" />
    </svg>
  );
}

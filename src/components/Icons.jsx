const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconScissors(props) {
  return (
    <svg viewBox="0 0 24 24" {...common} {...props}>
      <circle cx="6" cy="6" r="2.4" />
      <circle cx="6" cy="18" r="2.4" />
      <line x1="20" y1="4" x2="8.4" y2="14" />
      <line x1="8.4" y1="10" x2="20" y2="20" />
      <line x1="7.6" y1="12" x2="4" y2="12" />
    </svg>
  );
}

export function IconTape(props) {
  return (
    <svg viewBox="0 0 24 24" {...common} {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M12 3v3M21 12h-3M12 21v-3M3 12h3" />
    </svg>
  );
}

export function IconThread(props) {
  return (
    <svg viewBox="0 0 24 24" {...common} {...props}>
      <path d="M3 20c4-1 4-4 8-5s5-4 9-5" />
      <circle cx="18.5" cy="6.5" r="3" />
      <path d="M17 5.3l3 2.4M20 5.3l-3 2.4" strokeWidth="1.1" />
    </svg>
  );
}

export function IconBriefcase(props) {
  return (
    <svg viewBox="0 0 24 24" {...common} {...props}>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="3" y1="13" x2="21" y2="13" />
    </svg>
  );
}

export function IconPin(props) {
  return (
    <svg viewBox="0 0 24 24" {...common} {...props}>
      <line x1="12" y1="4" x2="12" y2="14" />
      <circle cx="12" cy="4" r="2.4" fill="currentColor" stroke="none" />
      <line x1="8" y1="20" x2="16" y2="20" strokeWidth="1.2" opacity="0.5" />
    </svg>
  );
}

export function IconSpark(props) {
  return (
    <svg viewBox="0 0 24 24" {...common} {...props}>
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3 3M18 18l-3-3M18 6l-3 3M6 18l3-3" strokeWidth="1.4" />
    </svg>
  );
}

export function IconHeart(props) {
  return (
    <svg viewBox="0 0 24 24" {...common} {...props}>
      <path d="M12 20s-7-4.6-9.4-9C1 7.8 2.6 4.6 6 4.2c2-.2 3.6.9 6 3.4 2.4-2.5 4-3.6 6-3.4 3.4.4 5 3.6 3.4 6.8C19 15.4 12 20 12 20z" />
    </svg>
  );
}

export function IconImage(props) {
  return (
    <svg viewBox="0 0 24 24" {...common} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="M21 16l-5.5-5.5a2 2 0 0 0-2.8 0L3 20" />
    </svg>
  );
}

export function IconWhatsapp(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.6.9-.8 1-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.2-.4.1-.2 0-.4 0-.5-.1-.1-.6-1.4-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.6-.3z"
      />
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2a8.1 8.1 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z"
      />
    </svg>
  );
}

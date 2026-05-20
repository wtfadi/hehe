interface GlitchTextProps {
  text: string;
  className?: string;
}

export function GlitchText({ text, className = '' }: GlitchTextProps) {
  return (
    <span className={`text-glitch inline-block ${className}`} data-text={text}>
      {text}
    </span>
  );
}

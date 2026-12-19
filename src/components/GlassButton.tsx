import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  PointerEvent,
  ReactNode,
} from 'react';

type Variant = 'volt' | 'clear';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-[13px]',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-[15px]',
};

/** Moves the glass specular highlight to follow the pointer. */
function trackLight(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  el.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

function resetLight(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--mx', '50%');
  event.currentTarget.style.setProperty('--my', '0%');
}

/**
 * Apple-style Liquid Glass button.
 * `volt` = tinted primary glass, `clear` = transparent secondary glass.
 */
export function GlassButton(props: ButtonProps | AnchorProps) {
  const { variant = 'clear', size = 'md', children, className = '', ...rest } = props;

  const classes = [
    'lg lg-interactive inline-flex items-center justify-center gap-2 rounded-full',
    'font-semibold tracking-wide whitespace-nowrap select-none',
    variant === 'volt' ? 'lg-volt' : 'lg-clear',
    sizes[size],
    className,
  ].join(' ');

  const content = <span className="inline-flex items-center gap-2">{children}</span>;

  if ('href' in rest && rest.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        {...anchorProps}
        className={classes}
        onPointerMove={trackLight}
        onPointerLeave={resetLight}
      >
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type="button"
      {...buttonProps}
      className={classes}
      onPointerMove={trackLight}
      onPointerLeave={resetLight}
    >
      {content}
    </button>
  );
}

/** Small glass label chip used above section headings. */
export function GlassTag({ children }: { children: ReactNode }) {
  return (
    <span className="lg lg-clear inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-[0.08em] text-foam/90">
      <span className="h-1.5 w-1.5 rounded-full bg-volt" aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}

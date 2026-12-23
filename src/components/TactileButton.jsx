/**
 * Tactile Button — a physical press state built from a firm edge,
 * compressible depth, and a face that depresses on press.
 * Inspired by dqnamo Lab's Tactile Button study.
 */

const VARIANTS = new Set(['red', 'ghost', 'outline-dark', 'outline-light', 'dark']);

export function TactileButton({
  href,
  children,
  icon,
  variant = 'red',
  size,
  full = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const safeVariant = VARIANTS.has(variant) ? variant : 'red';
  const classes = [
    'btn',
    `btn--${safeVariant}`,
    'btn--tactile',
    size === 'lg' ? 'btn--lg' : '',
    full ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className="btn__arrow" aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}

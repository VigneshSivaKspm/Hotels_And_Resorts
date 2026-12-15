import React from 'react';

const VARIANT_CLASSES = {
  primary:
    'bg-[#183D35] text-[#F9F7F2] border border-[#183D35] hover:bg-[#102923] hover:border-[#102923] min-h-[48px] px-7 py-3 rounded-[4px]',
  'primary-light':
    'bg-[#F9F7F2] text-[#102923] border border-[#F9F7F2] hover:bg-[#EDE5D8] hover:border-[#EDE5D8] min-h-[48px] px-7 py-3 rounded-[4px]',
  secondary:
    'bg-transparent text-[#183D35] border border-[#183D35]/40 hover:bg-[#183D35] hover:text-[#F9F7F2] hover:border-[#183D35] min-h-[48px] px-7 py-3 rounded-[4px]',
  'secondary-light':
    'bg-transparent text-[#F9F7F2] border border-[#F9F7F2]/45 hover:bg-[#F9F7F2]/12 hover:border-[#C5A46D] min-h-[48px] px-7 py-3 rounded-[4px]',
  text:
    'bg-transparent text-[#183D35] px-0 py-2 min-h-[44px] hover:text-[#102923]',
  'text-light':
    'bg-transparent text-[#F9F7F2] px-0 py-2 min-h-[44px] hover:text-[#C5A46D]',
};

export default function Button({
  children,
  variant = 'primary',
  href,
  icon: Icon,
  iconPosition = 'right',
  className = '',
  disabled = false,
  type = 'button',
  ...props
}) {
  const isTextVariant = variant === 'text' || variant === 'text-light';
  const baseClasses =
    'group inline-flex items-center justify-center gap-2.5 font-ui text-[0.8125rem] sm:text-[0.875rem] font-medium tracking-[0.06em] transition-all duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed select-none';

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="w-4 h-4 shrink-0 transition-transform duration-300" aria-hidden="true" />
      )}
      <span className={isTextVariant ? 'editorial-underline' : ''}>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon
          className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href && !disabled) {
    return (
      <a href={href} className={`${baseClasses} ${variantClass} ${className}`} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseClasses} ${variantClass} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
}

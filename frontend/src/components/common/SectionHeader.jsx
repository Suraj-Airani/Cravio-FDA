export default function SectionHeader({
  id,
  title,
  subtitle,
  rightContent,
  as = 'h2',
  className = '',
}) {
  const HeadingTag = as;

  return (
    <div className={`flex flex-wrap items-end justify-between gap-2 mb-4 sm:mb-6 ${className}`}>
      <div>
        <HeadingTag id={id} className="cravio-section-heading">
          {title}
        </HeadingTag>
        {subtitle && (
          <p
            className="text-sm sm:text-base md:text-[18px] mt-1"
            style={{
              fontWeight: 'var(--font-light)',
              color: 'var(--color-text-body)',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
      {rightContent && (
        <div
          style={{
            fontSize: 'var(--text-body)',
            color: 'var(--color-text-secondary)',
          }}
        >
          {rightContent}
        </div>
      )}
    </div>
  );
}

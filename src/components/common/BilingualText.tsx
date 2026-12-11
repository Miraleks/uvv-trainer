import { useLanguage } from '../../context/LanguageContext';
import type { SelectOption } from '../../types/trainer';

interface BilingualTextProps {
  de: string;
  ru?: string;
  separator?: string;
  ruClassName?: string;
  asBlock?: boolean;
  className?: string;
}

/**
 * Renders German text unconditionally and conditionally appends Russian
 * translation only when bilingual mode ('DE + RU') is active.
 */
export function BilingualText({
  de,
  ru,
  separator = ' / ',
  ruClassName,
  asBlock = false,
  className,
}: BilingualTextProps) {
  const { isBilingual } = useLanguage();

  if (asBlock) {
    return (
      <div className={className}>
        <span>{de}</span>
        {isBilingual && ru && <p className={ruClassName}>{ru}</p>}
      </div>
    );
  }

  return (
    <span className={className}>
      {de}
      {isBilingual && ru && (
        <span className={ruClassName}>
          {separator}
          {ru}
        </span>
      )}
    </span>
  );
}

interface RuOnlyProps {
  children: React.ReactNode;
  className?: string;
  as?: 'span' | 'p' | 'div';
}

/**
 * Conditionally renders Russian-only helper text when bilingual mode is active.
 */
export function RuOnly({ children, className, as = 'span' }: RuOnlyProps) {
  const { isBilingual } = useLanguage();
  if (!isBilingual) return null;

  if (as === 'p') return <p className={className}>{children}</p>;
  if (as === 'div') return <div className={className}>{children}</div>;
  return <span className={className}>{children}</span>;
}

/**
 * Formats <option> text cleanly without HTML tags inside native select options.
 */
export function formatOptionLabel(isBilingual: boolean, option: SelectOption): string {
  if (!isBilingual || !option.ru) return option.de;
  if (option.ruSeparator === 'dash') {
    return `${option.de} — ${option.ru}`;
  }
  return `${option.de} (${option.ru})`;
}

/**
 * Formats placeholder option text for native <select> elements.
 */
export function formatPlaceholder(isBilingual: boolean, de: string, ru: string): string {
  return isBilingual ? `${de} / ${ru}` : de;
}

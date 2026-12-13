import type { SelectHTMLAttributes, Ref } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import type { GapFillOption, SelectOption } from '../../types/trainer';
import { useShuffledOptions } from '../../utils/shuffle';
import { formatOptionLabel } from './BilingualText';

type DropdownOption = SelectOption | GapFillOption;

function isSelectOption(opt: DropdownOption): opt is SelectOption {
  return 'de' in opt;
}

export interface ShuffledSelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  options: readonly DropdownOption[];
  placeholder: string;
  resetKey?: string | number;
  selectRef?: Ref<HTMLSelectElement>;
}

/**
 * Native <select> wrapper that shuffles its options once on mount via Fisher-Yates,
 * always keeps the placeholder option first, preserves option order across re-renders
 * and DE / DE+RU language switches, and keys/matches strictly by option value.
 */
export function ShuffledSelect({
  options,
  placeholder,
  resetKey = 0,
  selectRef,
  ...selectProps
}: ShuffledSelectProps) {
  const { isBilingual } = useLanguage();
  const shuffledOptions = useShuffledOptions(options, resetKey);

  return (
    <select ref={selectRef} {...selectProps}>
      <option value="">{placeholder}</option>
      {shuffledOptions.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {isSelectOption(opt) ? formatOptionLabel(isBilingual, opt) : opt.label}
        </option>
      ))}
    </select>
  );
}

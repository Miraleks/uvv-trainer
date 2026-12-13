import { useEffect, useMemo, useRef, useState } from 'react';

/**
 * Returns a new array shuffled uniformly at random using the Fisher-Yates algorithm.
 * Does not mutate the input array.
 */
export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Shuffles a list of options once on component mount/initialization using Fisher-Yates.
 * Preserves the shuffled order across re-renders and language switches, and only
 * re-shuffles when `resetKey` or the set of option values changes.
 */
export function useShuffledOptions<T extends { value: string }>(
  options: readonly T[],
  resetKey: string | number = 0
): T[] {
  const optionsSignature = useMemo(
    () =>
      options
        .map((opt) => opt.value)
        .slice()
        .sort()
        .join('\0'),
    [options]
  );

  // Shuffle only the value order so label updates (if options objects change) never lose stability.
  const [shuffledValues, setShuffledValues] = useState<string[]>(() =>
    fisherYatesShuffle(options.map((opt) => opt.value))
  );

  const prevResetKeyRef = useRef(resetKey);
  const prevSignatureRef = useRef(optionsSignature);

  useEffect(() => {
    if (prevResetKeyRef.current !== resetKey || prevSignatureRef.current !== optionsSignature) {
      prevResetKeyRef.current = resetKey;
      prevSignatureRef.current = optionsSignature;
      setShuffledValues(fisherYatesShuffle(options.map((opt) => opt.value)));
    }
  }, [options, optionsSignature, resetKey]);

  return useMemo(() => {
    const byValue = new Map<string, T>();
    for (const opt of options) {
      byValue.set(opt.value, opt);
    }

    const ordered: T[] = [];
    for (const val of shuffledValues) {
      const match = byValue.get(val);
      if (match) {
        ordered.push(match);
        byValue.delete(val);
      }
    }
    // Fallback for any newly introduced option not yet in shuffledValues
    for (const remaining of byValue.values()) {
      ordered.push(remaining);
    }
    return ordered;
  }, [options, shuffledValues]);
}

import React, { useState, useEffect } from 'react';
import { formatRupiah, parseRupiahInput } from '../../utils/formatters';

interface RupiahInputProps {
  value: number;
  onChange: (val: number) => void;
  className?: string;
  placeholder?: string;
  autoFocus?: boolean;
}

export const RupiahInput: React.FC<RupiahInputProps> = ({
  value,
  onChange,
  className,
  placeholder = '0,00'
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [text, setText] = useState<string>(() => formatRupiah(value, false));

  // Sync formatted value when external value changes (e.g. presets or resets) and not currently typing
  useEffect(() => {
    if (!isFocused) {
      setText(formatRupiah(value, false));
    }
  }, [value, isFocused]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    
    // If user cleared the input
    if (!raw.trim()) {
      setText('');
      onChange(0);
      return;
    }

    // Keep only numbers and comma
    const cleanChars = raw.replace(/[^0-9,]/g, '');
    const parts = cleanChars.split(',');
    
    let intPart = parts[0] || '';
    if (intPart) {
      const intNum = parseInt(intPart, 10);
      if (!isNaN(intNum)) {
        intPart = intNum.toLocaleString('id-ID');
      } else {
        intPart = '';
      }
    }

    let formatted = intPart;
    if (parts.length > 1) {
      formatted += ',' + parts[1].slice(0, 2);
    }

    setText(formatted);
    const parsedNum = parseRupiahInput(formatted);
    onChange(parsedNum);
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    // When focused, if value is 0, allow easy typing
    if (value === 0) {
      setText('');
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    // On blur, enforce standard Indonesian currency decimal format e.g. "8.000.000,00"
    setText(formatRupiah(value, false));
  };

  return (
    <div className="relative">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-sage select-none pointer-events-none">
        Rp
      </span>
      <input
        type="text"
        inputMode="numeric"
        value={isFocused ? text : formatRupiah(value, false)}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        className={className || "w-full pl-12 pr-4 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-mono font-bold text-sm text-forest dark:text-cream focus:ring-2 focus:ring-sage"}
      />
    </div>
  );
};

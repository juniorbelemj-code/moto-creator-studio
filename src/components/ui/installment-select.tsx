import React from 'react';

interface InstallmentSelectProps {
  value: number;
  max: number;
  onChange: (installments: number) => void;
  min?: number;
}

export const InstallmentSelect = ({ value, max, onChange, min = 1 }: InstallmentSelectProps) => {
  return (
    <select
      className="border rounded px-2 py-1 text-sm bg-background"
      value={value}
      onChange={e => onChange(Number(e.target.value))}
      style={{ width: 64 }}
    >
      {Array.from({ length: max - min + 1 }, (_, i) => min + i).map(optVal => (
        <option value={optVal} key={optVal}>
          {optVal}x
        </option>
      ))}
    </select>
  );
};

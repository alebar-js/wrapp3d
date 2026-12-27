import React from 'react';
import styles from './LayoutButtonBar.module.css';
import LayoutButton from './LayoutButton';

interface ButtonBarOption<T> {
  value: T;
  label: string;
}

interface ButtonBarProps<T> {
  options: ButtonBarOption<T>[];
  selected: T;
  onChange: (value: T) => void;
}

// Generic version of LayoutButtonBar, shared by the layout and time-range bars.
const ButtonBar = <T,>({ options, selected, onChange }: ButtonBarProps<T>) => (
  <div className={styles.container}>
    {options.map((option, i) => (
      <LayoutButton
        key={i}
        onClick={() => onChange(option.value)}
        selected={selected === option.value}
      >
        {option.label}
      </LayoutButton>
    ))}
  </div>
);

export default ButtonBar;

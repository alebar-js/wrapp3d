import React from 'react';
import { TimeRange } from '../../types';
import ButtonBar from './ButtonBar';

const TIME_RANGES: { value: TimeRange; label: string }[] = [
  { value: 'short_term', label: 'LAST MONTH' },
  { value: 'medium_term', label: 'LAST 6 MONTHS' },
  { value: 'long_term', label: 'ALL TIME' },
];

interface TimeRangeBarProps {
  selected: TimeRange;
  onChange: (timeRange: TimeRange) => void;
}

const TimeRangeBar = ({ selected, onChange }: TimeRangeBarProps) => (
  <ButtonBar options={TIME_RANGES} selected={selected} onChange={onChange} />
);

export default TimeRangeBar;

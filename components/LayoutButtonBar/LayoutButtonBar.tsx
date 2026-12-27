import React from 'react';
import { LayoutName } from '../../types';
import ButtonBar from './ButtonBar';

interface ILayoutButtonBarProps {
  onLayoutChange: (layout: LayoutName) => void;
  layouts: LayoutName[];
  selectedLayout: LayoutName;
}

const LayoutButtonBar = ({
  onLayoutChange,
  layouts,
  selectedLayout,
}: ILayoutButtonBarProps) => (
  <ButtonBar
    options={layouts.map((layout) => ({
      value: layout,
      label: layout.toUpperCase(),
    }))}
    selected={selectedLayout}
    onChange={onLayoutChange}
  />
);

export default LayoutButtonBar;

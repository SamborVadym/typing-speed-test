import { TEXT_SIZES } from '../utils/appearance';
import { OptionGroup } from './OptionGroup';
import { ThemeSwitch } from './ThemeSwitch';
import type { Appearance, TextSize } from '../types/appearance';

interface AppearanceBarProps {
  appearance: Appearance;
  onToggleTheme: () => void;
  onSelectTextSize: (size: TextSize) => void;
}

export const AppearanceBar = ({ appearance, onToggleTheme, onSelectTextSize }: AppearanceBarProps) => (
  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
    <OptionGroup
      label="Text size"
      options={TEXT_SIZES}
      selected={appearance.textSize}
      onSelect={onSelectTextSize}
    />
    <ThemeSwitch theme={appearance.theme} onToggle={onToggleTheme} />
  </div>
);

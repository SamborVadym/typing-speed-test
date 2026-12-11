import { TEXT_SIZES, type Appearance, type TextSize } from '../utils/appearance';
import { optionClassName } from '../utils/styles';
import { OptionGroup } from './OptionGroup';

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
    <button
      type="button"
      aria-pressed={appearance.theme === 'light'}
      className={optionClassName(appearance.theme === 'light')}
      onClick={onToggleTheme}
    >
      Light theme
    </button>
  </div>
);

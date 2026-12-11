import { DURATIONS, type Duration, type Settings } from '../utils/settings';
import { TEXT_VARIANTS, type TextVariant } from '../utils/text';
import { OptionGroup } from './OptionGroup';

const DURATION_OPTIONS = DURATIONS.map((duration) => ({ id: duration, label: `${duration}s` }));

interface SettingsBarProps {
  settings: Settings;
  onSelectDuration: (duration: Duration) => void;
  onSelectVariant: (variant: TextVariant) => void;
}

export const SettingsBar = ({ settings, onSelectDuration, onSelectVariant }: SettingsBarProps) => (
  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-lg bg-slate-800 px-4 py-2">
    <OptionGroup
      label="Text"
      options={TEXT_VARIANTS}
      selected={settings.variant}
      onSelect={onSelectVariant}
    />
    <OptionGroup
      label="Time"
      options={DURATION_OPTIONS}
      selected={settings.duration}
      onSelect={onSelectDuration}
    />
  </div>
);

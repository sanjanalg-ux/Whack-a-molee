import { Volume2, VolumeX } from 'lucide-react';

export function SoundToggle({ enabled, onToggle, compact = false }) {
  return (
    <button
      type="button"
      className={`btn btn-icon-pill ${compact ? 'btn-icon-pill--compact' : ''} ${
        enabled ? 'is-on' : 'is-off'
      }`}
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute sound effects' : 'Enable sound effects'}
      title={enabled ? 'Sound On' : 'Sound Off'}
    >
      {enabled ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
      <span>{enabled ? 'Sound On' : 'Sound Off'}</span>
    </button>
  );
}

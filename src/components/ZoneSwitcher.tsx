import { Plus, Settings } from 'lucide-react';
import { useZoneStore } from '../store/useZoneStore';
import { ZoneTypeIcon } from './ZoneTypeIcon';

interface ZoneSwitcherProps {
  onSwitch: () => void;
  onCreate: () => void;
  onEdit: () => void;
}

export function ZoneSwitcher({ onSwitch, onCreate, onEdit }: ZoneSwitcherProps) {
  const zones = useZoneStore((s) => s.zones);
  const currentZone = useZoneStore((s) => s.currentZone);
  const selectZone = useZoneStore((s) => s.selectZone);

  const handleSelect = async (id: number) => {
    if (id === currentZone?.id) return;
    await selectZone(id);
    onSwitch();
  };

  return (
    <div className="zone-switcher">
      <div className="zone-tabs" role="tablist" aria-label="Зоны">
        {zones.map((zone) => (
          <button
            key={zone.id}
            role="tab"
            aria-selected={currentZone?.id === zone.id}
            className={`zone-tab ${currentZone?.id === zone.id ? 'is-active' : ''}`}
            onClick={() => handleSelect(zone.id)}
            title={zone.name}
          >
            <ZoneTypeIcon type={zone.type} className="zone-tab-icon" />
            <span className="zone-tab-name">{zone.name}</span>
          </button>
        ))}
        <button
          className="zone-tab zone-tab-add"
          onClick={onCreate}
          title="Добавить зону"
          aria-label="Добавить зону"
        >
          <Plus className="zone-tab-icon" size={16} />
        </button>
      </div>

      {currentZone && (
        <button
          className="zone-edit-btn"
          onClick={onEdit}
          title="Редактировать текущую зону"
        >
          <Settings className="zone-edit-btn-icon" size={15} />
          <span className="zone-edit-btn-label">Настройки</span>
        </button>
      )}
    </div>
  );
}
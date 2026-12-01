import { Apple, CheckCircle, Flower2, Nut, Sprout, type LucideIcon } from 'lucide-react';
import type { PlantStatus } from '../types';

/** Иконки статусов растений вместо эмодзи: одинаково выглядят во всех ОС */
const PLANT_STATUS_ICONS: Record<PlantStatus, LucideIcon> = {
  sown:      Nut,       // 🌰 семечко в грунте
  growing:   Sprout,    // 🌱 росток
  flowering: Flower2,   // 🌸 цветение
  fruiting:  Apple,     // 🍅 плоды
  done:      CheckCircle,
};

interface PlantStatusIconProps {
  status: PlantStatus;
  /** Размер в px, по умолчанию 16 */
  size?: number;
  className?: string;
}

export function PlantStatusIcon({ status, size = 16, className }: PlantStatusIconProps) {
  const Icon = PLANT_STATUS_ICONS[status];
  if (!Icon) return null;
  return <Icon className={className} size={size} aria-hidden="true" />;
}

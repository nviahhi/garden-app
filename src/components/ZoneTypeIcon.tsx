import { Frame, Rows3, Wheat, type LucideIcon } from 'lucide-react';
import type { ZoneType } from '../types';

/** Иконки типов зон вместо эмодзи: одинаково выглядят во всех ОС */
const ZONE_TYPE_ICONS: Record<ZoneType, LucideIcon> = {
  shelf: Rows3,
  surface: Frame,
  garden: Wheat,
};

interface ZoneTypeIconProps {
  type: ZoneType;
  /** Размер в px, по умолчанию 16 */
  size?: number;
  className?: string;
}

export function ZoneTypeIcon({ type, size = 16, className }: ZoneTypeIconProps) {
  const Icon = ZONE_TYPE_ICONS[type];
  if (!Icon) return null;
  return <Icon className={className} size={size} aria-hidden="true" />;
}

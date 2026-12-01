import { LogOut, Mail } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

interface UserBarProps {
  onLogout: () => void;
}

export function UserBar({ onLogout }: UserBarProps) {
  const user = useAuthStore((s) => s.user);

  // Показываем только для зарегистрированных (не гостей)
  if (!user || user.isAnonymous || !user.email) return null;

  return (
    <div className="user-bar">
      <div className="user-bar-identity">
        <span className="user-bar-avatar" aria-hidden="true">
          <Mail size={14} />
        </span>
        <span className="user-bar-email" title={user.email}>
          {user.email}
        </span>
      </div>
      <button
        className="user-bar-logout"
        onClick={onLogout}
        title="Выйти из аккаунта"
      >
        <LogOut size={14} />
        Выйти
      </button>
    </div>
  );
}
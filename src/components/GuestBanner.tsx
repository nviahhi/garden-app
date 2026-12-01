import { useState } from 'react';
import { CloudOff, LogOut, UserPlus } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { AuthModal } from './AuthModal';

interface GuestBannerProps {
  onLogout: () => void;
}

export function GuestBanner({ onLogout }: GuestBannerProps) {
  const user = useAuthStore((s) => s.user);
  const [showAuth, setShowAuth] = useState(false);

  if (!user?.isAnonymous) return null;

  const handleLogout = () => {
    if (confirm('Выйти и начать заново? Текущие данные останутся в системе, но недоступны без токена.')) {
      onLogout();
    }
  };

  return (
    <>
      <div className="guest-banner">
        <CloudOff className="guest-banner-icon" size={16} />
        <span className="guest-banner-text">
          Прогресс не сохранён. Создайте аккаунт, чтобы не потерять данные.
        </span>
        <button
          className="guest-banner-save"
          onClick={() => setShowAuth(true)}
        >
          <UserPlus size={14} />
          Сохранить прогресс
        </button>
        <button
          className="guest-banner-logout"
          onClick={handleLogout}
          title="Выйти и начать заново"
        >
          <LogOut size={14} />
        </button>
      </div>

      {showAuth && (
        <AuthModal
          initialMode="signup"
          onClose={() => setShowAuth(false)}
        />
      )}
    </>
  );
}
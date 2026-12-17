import { useState } from 'react';
import { BarChart3, Loader2, NotebookPen, Rows3, ScanSearch, Sparkles, Sprout, type LucideIcon } from 'lucide-react';
import { AuthModal } from './AuthModal';
import { useAuthStore } from '../store/useAuthStore';

interface WelcomeScreenProps {
  onStart: () => void;
  onDemo: () => Promise<void>;
}

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
}

const FEATURES: Feature[] = [
  {
    icon: Rows3,
    title: 'Стеллаж, подоконник, огород',
    text: 'Разные зоны со своим масштабом, полками и контейнерами',
  },
  {
    icon: Sprout,
    title: 'Каждое растение под контролем',
    text: 'Сквозной номер, история статусов и пересадок, фотографии роста',
  },
  {
    icon: BarChart3,
    title: 'Статистика и экспорт',
    text: 'Всхожесть по сортам, распределение по статусам, поиск и PDF-отчёты',
  },
  {
    icon: NotebookPen,
    title: 'Заметки и наблюдения',
    text: 'Фиксируйте, что растёт лучше, что болеет, что стоит повторить в следующем сезоне',
  },
  {
    icon: ScanSearch,
    title: 'Советы ИИ',
    text: 'ИИ разберёт состояние сада и подскажет, когда поливать, чем подкормить и что сажать дальше',
  },
];

export function WelcomeScreen({ onStart, onDemo }: WelcomeScreenProps) {
  const ensureGuest = useAuthStore((s) => s.ensureGuest);

  const [authModal, setAuthModal] = useState<'login' | 'signup' | null>(null);
  const [loading, setLoading] = useState<'start' | 'demo' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const busy = loading !== null;

  const handleStart = async () => {
    setError(null);
    setLoading('start');
    try {
      await ensureGuest();   // ← гость создаётся только здесь
      onStart();
    } catch {
      setError('Не удалось создать сессию. Проверьте соединение и попробуйте снова.');
    } finally {
      setLoading(null);
    }
  };

  const handleDemo = async () => {
    setError(null);
    setLoading('demo');
    try {
      await ensureGuest();   // ← гость создаётся только здесь
      await onDemo();
    } catch {
      setError('Не удалось загрузить демо-данные. Попробуйте ещё раз.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="welcome">
      <div className="welcome-content">
        <div className="welcome-icon" aria-hidden="true">
          <Sprout size={36} strokeWidth={1.75} />
        </div>
        <h1>Журнал рассады</h1>
        <p className="welcome-subtitle">
          Личный учёт растений — от семечка до урожая. Создавайте зоны,
          добавляйте контейнеры, следите за каждым ростком, ведите историю
          пересадок и получайте статистику по сезону.
        </p>

        <div className="welcome-features">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div className="welcome-feature" key={title}>
              <span className="welcome-feature-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <div>
                <strong>{title}</strong>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="welcome-actions">
          <button
            className="welcome-btn welcome-btn-primary"
            onClick={handleStart}
            disabled={busy}
          >
            <span className="welcome-btn-icon" aria-hidden="true">
              {loading === 'start' ? <Loader2 size={20} className="is-spinning" /> : <Sprout size={20} />}
            </span>
            <span className="welcome-btn-text">
              <span className="welcome-btn-title">
                {loading === 'start'
                  ? 'Создаю сессию…'
                  : 'Начать со своих данных'}
              </span>
              <span className="welcome-btn-hint">
                Создайте первую зону и контейнеры
              </span>
            </span>
          </button>

          <button
            className="welcome-btn welcome-btn-secondary"
            onClick={handleDemo}
            disabled={busy}
          >
            <span className="welcome-btn-icon" aria-hidden="true">
              {loading === 'demo' ? <Loader2 size={20} className="is-spinning" /> : <Sparkles size={20} />}
            </span>
            <span className="welcome-btn-text">
              <span className="welcome-btn-title">
                {loading === 'demo'
                  ? 'Загружаю демо…'
                  : 'Посмотреть на демо-данные'}
              </span>
              <span className="welcome-btn-hint">
                3 зоны, 7 контейнеров, готовые растения
              </span>
            </span>
          </button>
        </div>

        {error && <div className="form-error">{error}</div>}

        <div className="welcome-footer">
          <button
            className="welcome-link"
            onClick={() => setAuthModal('login')}
            disabled={busy}
          >
            Уже есть аккаунт? Войти
          </button>
          <span className="welcome-footer-sep">·</span>
          <button
            className="welcome-link"
            onClick={() => setAuthModal('signup')}
            disabled={busy}
          >
            Создать аккаунт
          </button>
        </div>

        <div className="welcome-contact">
          <span className="welcome-beta-badge">Бета-версия</span>
          <p className="welcome-contact-text">
            Идеи, пожелания и баг-репорты пишите{' '}
            <a
              className="welcome-contact-link"
              href="mailto:nadja.viahhi@gmail.com?subject=Журнал%20рассады"
            >
              сюда
            </a>
            .
          </p>
        </div>
      </div>

      {authModal && (
        <AuthModal
          initialMode={authModal}
          onClose={() => setAuthModal(null)}
        />
      )}
    </div>
  );
}
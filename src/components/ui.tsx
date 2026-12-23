import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';
import { CheckCircle2, Info, Sparkles, Star, Sun, X } from 'lucide-react';

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/* ───────────────────────── Botón ───────────────────────── */

type ButtonVariant = 'primary' | 'turquesa' | 'gold' | 'secondary' | 'ghost' | 'danger' | 'dark';
type ButtonSize = 'sm' | 'md' | 'lg';

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-cochinilla text-white shadow-[0_4px_0_#9B2C3A] hover:bg-[#d14857]',
  turquesa: 'bg-turquesa text-white shadow-[0_4px_0_#147D78] hover:bg-[#25b3ac]',
  gold: 'bg-oro text-noche shadow-[0_4px_0_#B4770C] hover:bg-[#f6bb48]',
  secondary: 'bg-white text-noche border-noche/10 shadow-[0_4px_0_rgba(31,42,68,0.13)] hover:bg-crema',
  ghost: 'bg-transparent text-noche hover:bg-noche/5',
  danger: 'bg-white text-cochinilla border-cochinilla/25 shadow-[0_4px_0_rgba(200,62,77,0.22)] hover:bg-cochinilla-soft',
  dark: 'bg-noche text-white shadow-[0_4px_0_#0f1626] hover:bg-[#2a3757]',
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-sm rounded-xl',
  md: 'px-5 py-2.5 text-[15px] rounded-2xl',
  lg: 'px-6 py-3.5 text-lg rounded-2xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex select-none items-center justify-center gap-2 border-2 border-transparent font-display font-extrabold leading-none transition-all duration-150 active:translate-y-[3px] active:shadow-none disabled:pointer-events-none disabled:opacity-45 disabled:saturate-50',
        BUTTON_SIZES[size],
        BUTTON_VARIANTS[variant],
        variant === 'ghost' && 'border-transparent shadow-none active:translate-y-0',
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ───────────────────────── Barra de progreso ───────────────────────── */

export function ProgressBar({
  value,
  color = '#1EA7A0',
  className,
  barClassName,
  label,
}: {
  value: number;
  color?: string;
  className?: string;
  barClassName?: string;
  label?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round((Number.isFinite(value) ? value : 0) * 100)));
  return (
    <div
      className={cx('h-3 w-full overflow-hidden rounded-full bg-noche/10', className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label={label}
    >
      <div
        className={cx('h-full rounded-full transition-[width] duration-500 ease-out shadow-[inset_0_-2px_0_rgba(0,0,0,0.08)]', barClassName)}
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  );
}

/* ───────────────────────── Estrellas ───────────────────────── */

export function Stars({ count, size = 18, className }: { count: number; size?: number; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-0.5', className)} aria-label={`${count} de 3 estrellas`}>
      {[1, 2, 3].map((n) => (
        <Star
          key={n}
          size={size}
          strokeWidth={2.4}
          fill={n <= count ? '#F2B134' : '#EDE3D3'}
          stroke={n <= count ? '#C98A14' : '#D9CCB8'}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

/* ───────────────────────── Moneda Inti ───────────────────────── */

export function IntiCoin({ size = 22, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cx('inline-flex shrink-0 items-center justify-center rounded-full bg-oro text-noche shadow-[0_1.5px_0_#B4770C]', className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Sun size={Math.round(size * 0.68)} strokeWidth={2.6} fill="#FFF0B8" />
    </span>
  );
}

export function IntiAmount({ amount, size = 18, className }: { amount: number | string; size?: number; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-1 font-extrabold text-noche', className)}>
      <IntiCoin size={size} />
      <span>{amount}</span>
    </span>
  );
}

/* ───────────────────────── Modal ───────────────────────── */

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  maxWidthClass = 'sm:max-w-md',
  hideClose = false,
}: {
  open: boolean;
  onClose?: () => void;
  title?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  maxWidthClass?: string;
  hideClose?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-noche/55 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : 'Diálogo'}
        className={cx(
          'relative max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-6 shadow-2xl animate-slide-up sm:rounded-[28px]',
          maxWidthClass,
        )}
      >
        {(title || (!hideClose && onClose)) && (
          <div className="mb-4 flex items-start justify-between gap-4">
            {title && <h3 className="text-2xl text-noche">{title}</h3>}
            {!hideClose && onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="ml-auto -mr-1 -mt-1 rounded-full p-2 text-noche-soft transition-colors hover:bg-noche/5 hover:text-noche"
              >
                <X size={22} />
              </button>
            )}
          </div>
        )}
        <div>{children}</div>
        {footer && <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">{footer}</div>}
      </div>
    </div>
  );
}

/* ───────────────────────── Avisos (toasts) ───────────────────────── */

type ToastTone = 'info' | 'success' | 'error' | 'reward';

interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

interface ToastApi {
  toast: (message: string, tone?: ToastTone) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

const TOAST_STYLES: Record<ToastTone, string> = {
  info: 'bg-white text-noche border-turquesa/30',
  success: 'bg-white text-noche border-selva/40',
  error: 'bg-white text-noche border-cochinilla/40',
  reward: 'bg-oro-soft text-noche border-oro/70',
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, tone: ToastTone = 'info') => {
      const id = nextId.current++;
      setItems((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => remove(id), 3400);
    },
    [remove],
  );

  const api = useMemo<ToastApi>(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-3 z-[95] flex flex-col items-center gap-2 px-4" aria-live="polite">
        {items.map((item) => (
          <div
            key={item.id}
            className={cx(
              'pointer-events-auto flex max-w-md items-center gap-2.5 rounded-2xl border-2 px-4 py-3 text-sm font-extrabold shadow-[0_6px_20px_rgba(31,42,68,0.18)] animate-slide-up',
              TOAST_STYLES[item.tone],
            )}
          >
            {item.tone === 'success' && <CheckCircle2 size={20} className="shrink-0 text-selva" />}
            {item.tone === 'error' && <Info size={20} className="shrink-0 text-cochinilla" />}
            {item.tone === 'info' && <Info size={20} className="shrink-0 text-turquesa" />}
            {item.tone === 'reward' && <Sparkles size={20} className="shrink-0 text-oro-dark" />}
            <span className="leading-snug">{item.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast debe usarse dentro de ToastProvider');
  return ctx;
}

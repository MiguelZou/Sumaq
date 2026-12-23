import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Check, Lightbulb, Volume2 } from 'lucide-react';
import type {
  ChoiceExercise,
  Exercise,
  FillExercise,
  MatchExercise,
  NumericExercise,
  OrderExercise,
} from '../types';
import { shuffleWithSeed } from '../content/helpers';
import { canSpeak, speak, stopSpeaking } from '../lib/speech';
import { Button, cx } from './ui';

interface ViewProps<T extends Exercise> {
  ex: T;
  answered: boolean;
  onResult: (correct: boolean, mistakes?: number) => void;
}

/* ───────────────────────── Piezas compartidas ───────────────────────── */

function PassageCard({ title, text }: { title?: string; text: string }) {
  return (
    <div className="mb-4 rounded-3xl border-2 border-oro/40 bg-white p-4 shadow-[0_4px_0_rgba(242,177,52,0.18)] sm:p-5">
      <div className="mb-2 flex items-center gap-2 text-oro-dark">
        <BookOpen size={18} strokeWidth={2.6} />
        <span className="text-xs font-extrabold uppercase tracking-[0.16em]">{title ?? 'Lee con atención'}</span>
      </div>
      <div className="max-h-60 overflow-y-auto whitespace-pre-line pr-1 text-left text-[15px] font-semibold leading-relaxed text-noche sm:text-base">
        {text}
      </div>
    </div>
  );
}

function PromptHeader({ ex }: { ex: Exercise }) {
  const listenOnly = ex.kind === 'choice' && ex.listenOnly === true;
  const handleSpeak = () => {
    if (ex.speak) speak(ex.speak, ex.speakLang ?? 'es');
  };
  return (
    <div className="mb-4 flex items-start gap-3">
      <h1 className="flex-1 text-balance text-left font-display text-2xl font-extrabold leading-snug text-noche sm:text-[28px]">
        {ex.kind === 'choice' ? ex.prompt : ex.prompt}
      </h1>
      {ex.speak && !listenOnly && (
        <button
          type="button"
          onClick={handleSpeak}
          className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-turquesa/25 bg-turquesa-soft px-3 py-2 text-sm font-extrabold text-turquesa-dark transition-all hover:bg-turquesa hover:text-white active:translate-y-[2px]"
          aria-label="Escuchar en voz alta"
          title="Escuchar"
        >
          <Volume2 size={18} />
          <span className="hidden sm:inline">Escuchar</span>
        </button>
      )}
    </div>
  );
}

function CheckAction({ disabled, onClick }: { disabled: boolean; onClick: () => void }) {
  return (
    <div className="mt-6 flex justify-center sm:justify-end">
      <Button size="lg" onClick={onClick} disabled={disabled} className="w-full sm:w-auto sm:min-w-[200px]">
        Comprobar
      </Button>
    </div>
  );
}

/* ───────────────────────── Opción múltiple ───────────────────────── */

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function ChoiceView({ ex, answered, onResult }: ViewProps<ChoiceExercise>) {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (!ex.listenOnly || !ex.speak) return;
    const timer = window.setTimeout(() => {
      speak(ex.speak!, ex.speakLang ?? 'es');
    }, 450);
    return () => {
      window.clearTimeout(timer);
      stopSpeaking();
    };
  }, [ex]);

  const handleListen = () => {
    if (ex.speak) speak(ex.speak, ex.speakLang ?? 'es');
  };

  const submit = () => {
    if (selected === null || answered) return;
    onResult(selected === ex.answer);
  };

  const shortOptions = ex.options.every((o) => o.length <= 20);

  const optionClass = (i: number) => {
    if (answered) {
      if (i === ex.answer) return 'border-selva bg-selva-soft text-noche shadow-[0_4px_0_rgba(63,163,77,0.25)]';
      if (i === selected) return 'border-cochinilla bg-cochinilla-soft text-noche shadow-[0_4px_0_rgba(200,62,77,0.22)]';
      return 'border-noche/5 bg-white/60 text-noche-soft opacity-70';
    }
    if (i === selected) return 'border-turquesa bg-turquesa-soft text-noche shadow-[0_4px_0_rgba(30,167,160,0.3)]';
    return 'border-noche/10 bg-white text-noche shadow-[0_4px_0_rgba(31,42,68,0.08)] hover:border-turquesa/60';
  };

  const badgeClass = (i: number) => {
    if (answered) {
      if (i === ex.answer) return 'bg-selva text-white';
      if (i === selected) return 'bg-cochinilla text-white';
      return 'bg-noche/5 text-noche-soft';
    }
    if (i === selected) return 'bg-turquesa text-white';
    return 'bg-noche/5 text-noche-soft';
  };

  return (
    <div>
      {ex.listenOnly && (
        <div className="mb-5 flex flex-col items-center">
          <button
            type="button"
            onClick={handleListen}
            aria-label="Escuchar audio"
            className="animate-pulse-ring flex h-28 w-28 items-center justify-center rounded-full bg-turquesa text-white shadow-[0_8px_0_#147D78] transition-all hover:bg-[#25b3ac] active:translate-y-1 active:shadow-[0_4px_0_#147D78]"
          >
            <Volume2 size={50} strokeWidth={2.2} />
          </button>
          <p className="mt-4 text-center text-sm font-bold text-noche-soft">
            {canSpeak() ? 'Toca el altavoz para escuchar otra vez' : 'Este dispositivo no tiene voz disponible. ¡Elige la respuesta que creas correcta!'}
          </p>
        </div>
      )}

      <div className={cx('mt-2 grid gap-2.5', shortOptions && ex.options.length > 2 && 'sm:grid-cols-2')}>
        {ex.options.map((option, i) => (
          <button
            key={i}
            type="button"
            disabled={answered}
            onClick={() => setSelected(i)}
            className={cx(
              'flex min-h-[60px] w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-[17px] font-extrabold leading-snug transition-all duration-150',
              !answered && 'active:translate-y-[3px] active:shadow-none',
              optionClass(i),
            )}
          >
            <span
              className={cx(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition-colors',
                badgeClass(i),
              )}
            >
              {answered && i === ex.answer ? <Check size={17} strokeWidth={3.2} /> : LETTERS[i] ?? i + 1}
            </span>
            <span className="flex-1">{option}</span>
          </button>
        ))}
      </div>

      {!answered && <CheckAction disabled={selected === null} onClick={submit} />}
    </div>
  );
}

/* ───────────────────────── Respuesta numérica ───────────────────────── */

function parseNumeric(raw: string): number {
  return Number(raw.trim().replace(',', '.'));
}

function NumericView({ ex, answered, onResult }: ViewProps<NumericExercise>) {
  const [value, setValue] = useState('');
  const parsed = parseNumeric(value);
  const filled = value.trim() !== '' && Number.isFinite(parsed);

  const submit = () => {
    if (!filled || answered) return;
    onResult(Math.abs(parsed - ex.answer) < 1e-6);
  };

  const stateClass = answered
    ? Math.abs(parsed - ex.answer) < 1e-6
      ? 'border-selva bg-selva-soft text-selva-dark'
      : 'border-cochinilla bg-cochinilla-soft text-cochinilla-dark'
    : 'border-noche/15 bg-white text-noche focus:border-turquesa focus:ring-4 focus:ring-turquesa/15';

  return (
    <div className="flex flex-col items-center">
      <div className="mt-2 w-full max-w-xs">
        <label htmlFor="numeric-answer" className="mb-2 block text-center text-sm font-extrabold text-noche-soft">
          Escribe tu respuesta
        </label>
        <input
          id="numeric-answer"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          autoFocus
          value={value}
          disabled={answered}
          onChange={(e) => setValue(e.target.value.replace(/[^0-9.,-]/g, '').slice(0, 12))}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit();
          }}
          placeholder="?"
          className={cx(
            'w-full rounded-3xl border-[3px] px-4 py-4 text-center font-display text-4xl font-extrabold outline-none transition-all placeholder:text-noche/25',
            stateClass,
          )}
        />
      </div>
      <p className="mt-3 text-center text-sm font-bold text-noche-soft">
        Puedes usar números y, si necesitas, coma o punto decimal. Por ejemplo: 12 o 3,5.
      </p>
      {!answered && <CheckAction disabled={!filled} onClick={submit} />}
    </div>
  );
}

/* ───────────────────────── Ordenar ───────────────────────── */

interface TokenItem {
  id: number;
  text: string;
}

function OrderView({ ex, answered, onResult }: ViewProps<OrderExercise>) {
  const items = useMemo<TokenItem[]>(() => {
    let shuffled = shuffleWithSeed(
      ex.tokens.map((text, i) => ({ id: i, text })),
      `order-${ex.prompt}|${ex.tokens.join('|')}`,
    );
    if (shuffled.length > 1 && shuffled.map((t) => t.text).join('|') === ex.answer.join('|')) {
      shuffled = [...shuffled.slice(1), shuffled[0]];
    }
    return shuffled;
  }, [ex]);

  const [placed, setPlaced] = useState<TokenItem[]>([]);

  const placedIds = new Set(placed.map((p) => p.id));
  const pool = items.filter((t) => !placedIds.has(t.id));
  const userAnswer = placed.map((p) => p.text);
  const isCorrect = userAnswer.length === ex.answer.length && userAnswer.every((t, i) => t === ex.answer[i]);
  const slots = Math.max(items.length, placed.length);

  const place = (token: TokenItem) => {
    if (answered) return;
    setPlaced((prev) => (prev.some((p) => p.id === token.id) ? prev : [...prev, token]));
  };

  const remove = (id: number) => {
    if (answered) return;
    setPlaced((prev) => prev.filter((p) => p.id !== id));
  };

  const submit = () => {
    if (answered || placed.length !== items.length) return;
    onResult(isCorrect);
  };

  const answerBoxClass = answered
    ? isCorrect
      ? 'border-selva/50 bg-selva-soft/60'
      : 'border-cochinilla/40 bg-cochinilla-soft/50'
    : 'border-noche/15 bg-crema/60';

  return (
    <div>
      <p className="mb-2 text-sm font-extrabold text-noche-soft">
        Toca las fichas en orden. Toca una ficha ya colocada para quitarla.
      </p>

      <div className={cx('flex min-h-[76px] flex-wrap content-start gap-2 rounded-3xl border-2 border-dashed p-3 transition-colors', answerBoxClass)}>
        {Array.from({ length: slots }, (_, i) => {
          const token = placed[i];
          if (!token) {
            return (
              <span
                key={`slot-${i}`}
                className="flex min-h-[46px] min-w-[52px] items-center justify-center rounded-xl border-2 border-dashed border-noche/15 px-3 text-lg font-extrabold text-noche/20"
              >
                {i + 1}
              </span>
            );
          }
          return (
            <button
              key={token.id}
              type="button"
              disabled={answered}
              onClick={() => remove(token.id)}
              className={cx(
                'min-h-[46px] rounded-xl border-2 px-3.5 py-2 text-lg font-extrabold shadow-[0_3px_0_rgba(31,42,68,0.1)] transition-all',
                answered
                  ? 'border-selva/40 bg-white text-noche'
                  : 'border-turquesa bg-white text-noche hover:border-cochinilla/50 active:translate-y-[2px] active:shadow-none',
              )}
            >
              {token.text}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex min-h-[56px] flex-wrap gap-2 rounded-3xl border-2 border-noche/5 bg-white/70 p-3">
        {pool.length === 0 ? (
          <span className="flex w-full items-center justify-center py-2 text-sm font-bold text-noche-soft">
            {answered ? 'Respuesta enviada' : '¡Ya colocaste todas las fichas! Toca «Comprobar».'}
          </span>
        ) : (
          pool.map((token) => (
            <button
              key={token.id}
              type="button"
              disabled={answered}
              onClick={() => place(token)}
              className="min-h-[46px] rounded-xl border-2 border-noche/15 bg-crema px-3.5 py-2 text-lg font-extrabold text-noche shadow-[0_3px_0_rgba(31,42,68,0.1)] transition-all hover:border-turquesa hover:bg-turquesa-soft active:translate-y-[2px] active:shadow-none disabled:opacity-50"
            >
              {token.text}
            </button>
          ))
        )}
      </div>

      {!answered && <CheckAction disabled={placed.length !== items.length} onClick={submit} />}
    </div>
  );
}

/* ───────────────────────── Unir parejas ───────────────────────── */

function MatchView({ ex, answered, onResult }: ViewProps<MatchExercise>) {
  const rightOrder = useMemo(() => {
    let order = shuffleWithSeed(
      ex.pairs.map((_, i) => i),
      `match-${ex.prompt}|${ex.pairs.map((p) => p.right).join('|')}`,
    );
    if (order.length > 1 && order.every((v, i) => v === i)) {
      order = [...order.slice(1), order[0]];
    }
    return order;
  }, [ex]);

  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [selectedRight, setSelectedRight] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: number; right: number } | null>(null);
  const [showError, setShowError] = useState(false);
  const mistakesRef = useRef(0);
  const completedRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const evaluate = (left: number, right: number) => {
    if (completedRef.current) return;
    if (left === right) {
      const next = [...matched, left];
      setMatched(next);
      setSelectedLeft(null);
      setSelectedRight(null);
      setShowError(false);
      if (next.length === ex.pairs.length) {
        completedRef.current = true;
        const mistakes = mistakesRef.current;
        onResult(mistakes === 0, mistakes);
      }
    } else {
      mistakesRef.current += 1;
      setWrongPair({ left, right });
      setShowError(true);
      setSelectedLeft(null);
      setSelectedRight(null);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setWrongPair(null), 600);
    }
  };

  const clickLeft = (i: number) => {
    if (answered || wrongPair || completedRef.current || matched.includes(i)) return;
    if (selectedLeft === i) {
      setSelectedLeft(null);
      return;
    }
    if (selectedRight !== null) {
      setSelectedLeft(i);
      evaluate(i, selectedRight);
      return;
    }
    setSelectedLeft(i);
    setShowError(false);
  };

  const clickRight = (pairIndex: number) => {
    if (answered || wrongPair || completedRef.current || matched.includes(pairIndex)) return;
    if (selectedLeft !== null) {
      evaluate(selectedLeft, pairIndex);
    } else {
      setSelectedRight((prev) => (prev === pairIndex ? null : pairIndex));
      setShowError(false);
    }
  };

  const cardClass = (isMatched: boolean, isSelected: boolean, isWrong: boolean) => {
    if (isMatched) return 'border-selva bg-selva-soft text-selva-dark shadow-[0_4px_0_rgba(63,163,77,0.25)]';
    if (isWrong) return 'border-cochinilla bg-cochinilla-soft text-cochinilla-dark animate-shake';
    if (isSelected) return 'border-turquesa bg-turquesa-soft text-noche shadow-[0_4px_0_rgba(30,167,160,0.3)]';
    return 'border-noche/10 bg-white text-noche shadow-[0_4px_0_rgba(31,42,68,0.08)] hover:border-turquesa/60';
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-sm font-extrabold text-noche-soft">Toca una tarjeta de la izquierda y luego su pareja de la derecha.</p>
        <span className="chip shrink-0 bg-turquesa-soft text-turquesa-dark">
          {matched.length}/{ex.pairs.length}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-4">
        <div className="flex flex-col gap-2.5">
          {ex.pairs.map((pair, i) => {
            const isMatched = matched.includes(i);
            const isSelected = selectedLeft === i;
            const isWrong = wrongPair?.left === i;
            return (
              <button
                key={`l-${i}`}
                type="button"
                disabled={answered || isMatched}
                onClick={() => clickLeft(i)}
                className={cx(
                  'flex min-h-[58px] w-full items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2.5 text-left text-[15px] font-extrabold leading-snug transition-all duration-150 sm:px-4 sm:text-base',
                  cardClass(isMatched, isSelected, isWrong),
                )}
              >
                <span>{pair.left}</span>
                {isMatched && <Check size={17} strokeWidth={3.2} className="shrink-0" />}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-2.5">
          {rightOrder.map((pairIndex) => {
            const isMatched = matched.includes(pairIndex);
            const isSelected = selectedRight === pairIndex;
            const isWrong = wrongPair?.right === pairIndex;
            return (
              <button
                key={`r-${pairIndex}`}
                type="button"
                disabled={answered || isMatched}
                onClick={() => clickRight(pairIndex)}
                className={cx(
                  'flex min-h-[58px] w-full items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2.5 text-left text-[15px] font-extrabold leading-snug transition-all duration-150 sm:px-4 sm:text-base',
                  cardClass(isMatched, isSelected, isWrong),
                )}
              >
                <span>{ex.pairs[pairIndex].right}</span>
                {isMatched && <Check size={17} strokeWidth={3.2} className="shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 min-h-[28px] text-center">
        {showError && !answered && (
          <p className="inline-flex items-center gap-1.5 rounded-full bg-cochinilla-soft px-3 py-1 text-sm font-extrabold text-cochinilla-dark animate-pop">
            Esa pareja no coincide. ¡Inténtalo otra vez!
          </p>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────── Completar oración ───────────────────────── */

function FillView({ ex, answered, onResult }: ViewProps<FillExercise>) {
  const [selected, setSelected] = useState<number | null>(null);

  const submit = () => {
    if (selected === null || answered) return;
    onResult(selected === ex.answer);
  };

  const isCorrect = selected === ex.answer;

  const chipClass = (i: number) => {
    if (answered) {
      if (i === ex.answer) return 'border-selva bg-selva-soft text-noche shadow-[0_4px_0_rgba(63,163,77,0.25)]';
      if (i === selected) return 'border-cochinilla bg-cochinilla-soft text-noche shadow-[0_4px_0_rgba(200,62,77,0.22)]';
      return 'border-noche/5 bg-white/60 text-noche-soft opacity-65';
    }
    if (i === selected) return 'border-turquesa bg-turquesa-soft text-noche shadow-[0_4px_0_rgba(30,167,160,0.3)]';
    return 'border-noche/10 bg-white text-noche shadow-[0_4px_0_rgba(31,42,68,0.08)] hover:border-turquesa/60';
  };

  const blankClass = answered
    ? isCorrect
      ? 'border-selva bg-selva-soft text-selva-dark'
      : 'border-cochinilla bg-cochinilla-soft text-cochinilla-dark'
    : selected !== null
      ? 'border-turquesa bg-turquesa-soft text-turquesa-dark'
      : 'border-dashed border-noche/25 bg-crema text-noche/35';

  return (
    <div>
      <div className="rounded-3xl border-2 border-noche/5 bg-white p-5 shadow-[0_4px_0_rgba(31,42,68,0.06)] sm:p-6">
        <p className="text-balance text-left text-xl font-extrabold leading-relaxed text-noche sm:text-2xl">
          {ex.before}{' '}
          <span className={cx('mx-1 inline-block min-w-[92px] rounded-xl border-2 px-3 py-0.5 text-center align-baseline', blankClass)}>
            {selected !== null ? ex.options[selected] : '_____'}
          </span>{' '}
          {ex.after}
        </p>
        {ex.translation && <p className="mt-3 text-sm font-bold text-noche-soft">Traducción: {ex.translation}</p>}
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2.5">
        {ex.options.map((option, i) => (
          <button
            key={i}
            type="button"
            disabled={answered}
            onClick={() => setSelected(i)}
            className={cx(
              'min-h-[48px] rounded-2xl border-2 px-4 py-2.5 text-base font-extrabold transition-all duration-150',
              !answered && 'active:translate-y-[3px] active:shadow-none',
              chipClass(i),
            )}
          >
            {option}
          </button>
        ))}
      </div>

      {!answered && <CheckAction disabled={selected === null} onClick={submit} />}
    </div>
  );
}

/* ───────────────────────── Envoltorio principal ───────────────────────── */

export function ExerciseView({
  exercise,
  answered,
  onResult,
}: {
  exercise: Exercise;
  answered: boolean;
  onResult: (correct: boolean, mistakes?: number) => void;
}) {
  return (
    <div className="animate-fade-in">
      {exercise.kind === 'choice' && exercise.passage && (
        <PassageCard title={exercise.passageTitle} text={exercise.passage} />
      )}
      <PromptHeader ex={exercise} />

      {exercise.kind === 'choice' && <ChoiceView ex={exercise} answered={answered} onResult={onResult} />}
      {exercise.kind === 'numeric' && <NumericView ex={exercise} answered={answered} onResult={onResult} />}
      {exercise.kind === 'order' && <OrderView ex={exercise} answered={answered} onResult={onResult} />}
      {exercise.kind === 'match' && <MatchView ex={exercise} answered={answered} onResult={onResult} />}
      {exercise.kind === 'fill' && <FillView ex={exercise} answered={answered} onResult={onResult} />}

      {exercise.hint && !answered && (
        <div className="mt-4 flex items-start gap-2 rounded-2xl border-2 border-oro/30 bg-oro-soft/70 px-4 py-3 text-left text-sm font-bold text-noche">
          <Lightbulb size={18} className="mt-0.5 shrink-0 text-oro-dark" />
          <span>
            <span className="font-extrabold">Pista: </span>
            {exercise.hint}
          </span>
        </div>
      )}
    </div>
  );
}

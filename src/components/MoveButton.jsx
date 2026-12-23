import { Outcome } from '../game/rules'

const RELATION_STYLES = {
    [Outcome.WIN]: {
        color: 'border-emerald-400/70 bg-emerald-500/15 text-emerald-900',
        label: 'You beat',
    },

    [Outcome.LOSE]: {
        color: 'border-rose-400/70 bg-rose-500/15 text-rose-900',
        label: 'Beats you',
    },

    [Outcome.DRAW]: {
        color: 'border-violet-400 bg-violet-500/25 text-violet-900',
        label: 'Your move',
    },
}

const DEFAULT_STYLE = {
    color: 'border-border bg-surface text-slate-900',
    label: '',
}

export default function MoveButton({
    name,
    relation,
    selected,
    disabled,
    onPreview,
    onClearPreview,
    onSelect,
}) {
    const style = RELATION_STYLES[relation] ?? DEFAULT_STYLE

    return (
        <button
            type="button"
            disabled={disabled}
            onMouseEnter={onPreview}
            onMouseLeave={onClearPreview}
            onFocus={onPreview}
            onBlur={onClearPreview}
            onClick={onSelect}
            data-selected={selected}
            className={`move-button ${style.color}`}
        >
            <span className="max-w-full mt-6 text-base sm:text-2xl font-bold wrap-anywhere">
                {name}
            </span>

            <span
                className="min-h-4 text-[10px] sm:text-xs font-medium uppercase tracking-wider"
            >
                {selected ? 'Selected' : style.label}
            </span>
        </button>
    )
}

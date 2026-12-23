import { Trophy, Frown, Minus, RotateCcw } from 'lucide-react'

import { Outcome } from '../game/rules'

const RESULTS = {
    [Outcome.WIN]: {
        title: 'You win!',
        color: 'text-emerald-700',
        icon: Trophy,
    },

    [Outcome.LOSE]: {
        title: 'You lose!',
        color: 'text-rose-700',
        icon: Frown,
    },

    [Outcome.DRAW]: {
        title: "It's a draw!",
        color: 'text-amber-800',
        icon: Minus,
    },
}

export default function RoundResult({ outcome, playerMove, computerMove, onNextRound }) {
    const { title, color, icon: Icon } = RESULTS[outcome]

    return (
        <section
            aria-live="polite"
            className="panel p-6"
        >
            <div className={'flex items-center justify-center gap-3 ' + color}>
                <Icon size={32} />

                <h2 className="text-3xl font-black">{title}</h2>
            </div>

            <div className="mt-6 grid grid-cols-3 items-center text-center">
                <div>
                    <p className="text-sm text-slate-600">You</p>

                    <p className="mt-1 text-xl font-bold wrap-anywhere">{playerMove}</p>
                </div>

                <span className="font-bold text-slate-500">VS</span>

                <div>
                    <p className="text-sm text-slate-600">Computer</p>

                    <p className="mt-1 text-xl font-bold wrap-anywhere">{computerMove}</p>
                </div>
            </div>

            <button
                type="button"
                onClick={onNextRound}
                className="btn-primary mt-6 w-full"
            >
                <RotateCcw size={18} />
                Next round
            </button>
        </section>
    )
}

import { useState } from 'react'
import { Settings } from 'lucide-react'

import GameBoard from './components/GameBoard'
import RoundResult from './components/RoundResult'
import FairnessPanel from './components/FairnessPanel'
import SettingsDialog from './components/SettingsDialog'

import { useGame } from './hooks/useGame'
import { GamePhase } from './game/constants'

export default function App() {
    const {
        moves,
        round,
        phase,
        outcome,
        hmac,
        playerMove,
        computerMove,
        secretKey,
        play,
        nextRound,
        updateMoves,
    } = useGame()

    const isReady = phase === GamePhase.READY
    const isFinished = phase === GamePhase.FINISHED
    const [settingsOpen, setSettingsOpen] = useState(false)
    return (
        <main className="mx-auto max-w-3xl space-y-7 px-4 py-8 sm:py-16">
            <section className="relative text-center">
                <p className="py-3 text-sm font-bold uppercase tracking-[0.2em] text-accent">
                    Round {String(round).padStart(2, '0')}
                </p>
                <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    aria-label="Game settings"
                    title="Game settings"
                    className="settings-button absolute top-0 right-0"
                >
                    <Settings size={19} />
                    <span className="hidden sm:inline">Settings</span>
                </button>
                <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">
                    {isFinished
                        ? 'Round complete'
                        : isReady
                            ? 'Pick your move'
                            : 'Preparing round…'}
                </h1>
            </section>
            <GameBoard
                moves={moves}
                playerMove={playerMove}
                disabled={!isReady}
                onPlay={play}
            />

            {isFinished && (
                <RoundResult
                    outcome={outcome}
                    playerMove={playerMove}
                    computerMove={computerMove}
                    onNextRound={nextRound}
                />
            )}

            {hmac && <FairnessPanel key={round} hmac={hmac} secretKey={secretKey} />}
            {settingsOpen && (
                <SettingsDialog
                    moves={moves}
                    onApply={updateMoves}
                    onClose={() => setSettingsOpen(false)}
                />
            )}
        </main>
    )
}

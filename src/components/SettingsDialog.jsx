import { useEffect, useRef, useState } from 'react'

import { Settings, X, Plus, Minus, RotateCcw, Check } from 'lucide-react'

import { DndContext, closestCenter } from '@dnd-kit/core'

import {
    SortableContext,
    arrayMove,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable'

import { DEFAULT_MOVES, MIN_MOVE_COUNT } from '../game/constants'

import { generateMoveName } from '../game/moveGenerator'
import { validateMoves } from '../game/validation'

import MoveEditor from './MoveEditor'

function createMove(name) {
    return {
        id: crypto.randomUUID(),
        name,
    }
}

export default function SettingsDialog({ moves, onApply, onClose }) {
    const dialogRef = useRef(null)

    const [draftMoves, setDraftMoves] = useState(() => moves.map(createMove))

    const [error, setError] = useState(null)

    useEffect(() => {
        const dialog = dialogRef.current

        dialog.showModal()

        return () => {
            dialog.close()
        }
    }, [])

    function renameMove(id, name) {
        setDraftMoves((previous) =>
            previous.map((move) => (move.id === id ? { ...move, name } : move)),
        )

        setError(null)
    }

    function regenerateMove(id) {
        const names = draftMoves.map((move) => move.name)
        const newName = generateMoveName(names)

        renameMove(id, newName)
    }

    function addMoves() {
        const names = draftMoves.map((move) => move.name)

        const firstName = generateMoveName(names)

        const secondName = generateMoveName([...names, firstName])

        const newMoves = [createMove(firstName), createMove(secondName)]

        setDraftMoves((previous) => [...previous, ...newMoves])

        setError(null)
    }

    function removeMoves() {
        if (draftMoves.length <= MIN_MOVE_COUNT) return

        setDraftMoves((previous) => previous.slice(0, -2))

        setError(null)
    }

    function resetMoves() {
        setDraftMoves(DEFAULT_MOVES.map(createMove))
        setError(null)
    }

    function handleSubmit(event) {
        event.preventDefault()

        const names = draftMoves.map((move) => move.name.trim().normalize())

        const validationError = validateMoves(names)

        if (validationError) {
            setError(validationError)
            return
        }

        onApply(names)
        onClose()
    }

    function handleDragEnd({ active, over }) {
        if (!over || active.id === over.id) return

        setDraftMoves((previous) => {
            const oldIndex = previous.findIndex((move) => move.id === active.id)

            const newIndex = previous.findIndex((move) => move.id === over.id)

            return arrayMove(previous, oldIndex, newIndex)
        })
    }

    return (
        <dialog
            ref={dialogRef}
            onCancel={onClose}
            aria-labelledby="settings-title"
            className="panel settings-dialog"
        >
            <form onSubmit={handleSubmit} className="space-y-5 p-6">
                <header className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Settings size={24} className="text-accent" />

                        <h2 id="settings-title" className="text-2xl font-bold">
                            Game settings
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close settings"
                        className="icon-button"
                    >
                        <X size={22} />
                    </button>
                </header>

                <p className="text-sm leading-relaxed text-slate-600">
                    Each move beats the preceding half of the other moves, wrapping around the list.
                    The total number of moves must be odd.
                </p>

                <div className="flex items-center justify-between">
                    <span className="font-semibold">Moves ({draftMoves.length})</span>

                    <button
                        type="button"
                        onClick={resetMoves}
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
                    >
                        <RotateCcw size={16} />
                        Restore defaults
                    </button>
                </div>

                <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext
                        items={draftMoves.map((move) => move.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <div
                            className="max-h-[40dvh] space-y-2 overflow-y-auto pr-1"
                        >
                            {draftMoves.map((move, index) => (
                                <MoveEditor
                                    key={move.id}
                                    move={move}
                                    index={index}
                                    onRename={renameMove}
                                    onRegenerate={regenerateMove}
                                />
                            ))}
                        </div>
                    </SortableContext>
                </DndContext>

                <div className="grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        onClick={addMoves}
                        className="btn-secondary"
                    >
                        <Plus size={18} />
                        Add 2 moves
                    </button>

                    <button
                        type="button"
                        onClick={removeMoves}
                        disabled={draftMoves.length <= MIN_MOVE_COUNT}
                        className="btn-secondary"
                    >
                        <Minus size={18} />
                        Remove 2 moves
                    </button>
                </div>

                {error && (
                    <p
                        role="alert"
                        className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-700"
                    >
                        {error}
                    </p>
                )}

                <footer
                    className="flex justify-end gap-3 border-t border-border pt-5"
                >
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl px-5 py-3 text-slate-700 hover:bg-violet-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="btn-primary"
                    >
                        <Check size={18} />
                        Apply changes
                    </button>
                </footer>
            </form>
        </dialog>
    )
}

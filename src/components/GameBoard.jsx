import { useState } from 'react'

import { determineOutcome } from '../game/rules'
import MoveButton from './MoveButton'

export default function GameBoard({ moves, playerMove, disabled, onPlay }) {
    const [previewIndex, setPreviewIndex] = useState(null)

    function getRelation(index) {
        if (previewIndex === null || disabled) {
            return null
        }

        return determineOutcome(previewIndex, index, moves.length)
    }

    function handlePlay(index) {
        setPreviewIndex(null)
        onPlay(index)
    }

    return (
        <section aria-label="Available moves">
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {moves.map((move, index) => (
                    <MoveButton
                        key={move}
                        name={move}
                        relation={getRelation(index)}
                        selected={playerMove === move}
                        disabled={disabled}
                        onPreview={() => setPreviewIndex(index)}
                        onClearPreview={() => setPreviewIndex(null)}
                        onSelect={() => handlePlay(index)}
                    />
                ))}
            </div>
        </section>
    )
}

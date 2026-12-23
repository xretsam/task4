import { useEffect, useState } from 'react'

import { DEFAULT_MOVES, GamePhase } from '../game/constants'
import { determineOutcome } from '../game/rules'
import { createCommitment, toHex } from '../game/hmac'

export function useGame() {
    const [moves, setMoves] = useState(DEFAULT_MOVES)
    const [round, setRound] = useState(1)

    const [phase, setPhase] = useState(GamePhase.PREPARING)
    const [commitment, setCommitment] = useState(null)
    const [playerIndex, setPlayerIndex] = useState(null)

    useEffect(() => {
        let cancelled = false

        async function prepareRound() {
            const newCommitment = await createCommitment(moves)

            if (cancelled) return

            setCommitment(newCommitment)
            setPhase(GamePhase.READY)
        }

        prepareRound()

        return () => {
            cancelled = true
        }
    }, [round, moves])

    function play(index) {
        if (phase !== GamePhase.READY) return
        if (!Number.isInteger(index) || index < 0 || index >= moves.length) return

        setPlayerIndex(index)
        setPhase(GamePhase.FINISHED)
    }

    function nextRound() {
        setPhase(GamePhase.PREPARING)
        setCommitment(null)
        setPlayerIndex(null)
        setRound(previous => previous + 1)
    }

    function updateMoves(newMoves) {
        setMoves([...newMoves])
        nextRound()
    }

    const isFinished = phase === GamePhase.FINISHED

    const outcome = isFinished
        ? determineOutcome(
            playerIndex,
            commitment.computerIndex,
            moves.length,
        )
        : null

    return {
        moves,
        round,
        phase,
        outcome,

        hmac: commitment?.hmac ?? null,

        playerMove: isFinished ? moves[playerIndex] : null,
        computerMove: isFinished ? commitment.computerMove : null,
        secretKey: isFinished ? toHex(commitment.secretKey) : null,

        play,
        nextRound,
        updateMoves,
    }
}

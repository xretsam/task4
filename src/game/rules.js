export const Outcome = Object.freeze({
    WIN: 'win',
    LOSE: 'lose',
    DRAW: 'draw',
})

export function determineOutcome(playerIndex, computerIndex, moveCount) {
    if (playerIndex === computerIndex) {
        return Outcome.DRAW
    }

    const half = (moveCount - 1) / 2
    const distance = (playerIndex - computerIndex + moveCount) % moveCount

    return distance <= half ? Outcome.WIN : Outcome.LOSE
}

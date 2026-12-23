import { MIN_MOVE_COUNT } from './constants'

export function validateMoves(moves) {
    if (moves.length < MIN_MOVE_COUNT) {
        return 'At least three moves are required.'
    }

    if (moves.length % 2 === 0) {
        return 'The number of moves must be odd.'
    }

    const names = moves.map(name => name.trim().normalize())

    if (names.some(name => name.length === 0)) {
        return 'Move names cannot be empty.'
    }

    const uniqueNames = new Set(
        names.map(name => name.toLowerCase()),
    )

    if (uniqueNames.size !== names.length) {
        return 'Move names must be unique.'
    }

    return null
}

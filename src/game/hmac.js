const KEY_SIZE = 32

export function generateSecretKey() {
    const key = new Uint8Array(KEY_SIZE)

    crypto.getRandomValues(key)

    return key
}

export function toHex(bytes) {
    return Array.from(bytes)
        .map(byte => byte.toString(16).padStart(2, '0'))
        .join('')
}

export function fromHex(hex) {
    if (!/^(?:[0-9a-f]{2})+$/i.test(hex)) {
        throw new Error('Invalid hexadecimal string')
    }

    const bytes = hex.match(/.{2}/g)

    return Uint8Array.from(
        bytes,
        byte => Number.parseInt(byte, 16),
    )
}

export function generateRandomIndex(moveCount) {
    const range = 2 ** 32
    const limit = range - (range % moveCount)
    const random = new Uint32Array(1)


    do {
        crypto.getRandomValues(random)
    } while (random[0] >= limit)

    return random[0] % moveCount
}

export async function calculateHmac(secretKey, message) {
    const algorithm = {
        name: 'HMAC',
        hash: 'SHA-256',
    }

    const key = await crypto.subtle.importKey(
        'raw',
        secretKey,
        algorithm,
        false,
        ['sign'],
    )

    const data = new TextEncoder().encode(message)

    const signature = await crypto.subtle.sign('HMAC', key, data)

    return toHex(new Uint8Array(signature))
}

export async function createCommitment(moves) {
    const computerIndex = generateRandomIndex(moves.length)
    const computerMove = moves[computerIndex]

    const secretKey = generateSecretKey()
    const hmac = await calculateHmac(secretKey, computerMove)

    return {
        computerIndex,
        computerMove,
        secretKey,
        hmac,
    }
}

export async function verifyCommitment(secretKey, move, originalHmac) {
    const calculatedHmac = await calculateHmac(secretKey, move)

    return calculatedHmac === originalHmac
}

const PREFIXES = [
    'Ar', 'Bel', 'Cor', 'Dar', 'El',
    'Fen', 'Gal', 'Hel', 'Is', 'Ka',
    'Lor', 'Mor', 'Nor', 'Or', 'Rav',
    'Sol', 'Tor', 'Val', 'Xan', 'Zer',
]

const SYLLABLES = [
    'a', 'e', 'i', 'o', 'u',
    'an', 'en', 'ar', 'ir', 'or',
    'al', 'el', 'on', 'is', 'ia',
]

const SUFFIXES = [
    'on', 'is', 'us', 'ar', 'os',
    'ion', 'ax', 'or', 'en', 'as',
    'ius', 'yn', 'a', 'ix', 'um',
]

function pick(items) {
    return items[Math.floor(Math.random() * items.length)]
}

function generateName(length) {
    let name = pick(PREFIXES)

    for (let i = 0; i < length; i++) {
        name += pick(SYLLABLES)
    }

    return name + pick(SUFFIXES)
}

export function generateMoveName(existingNames = []) {
    const usedNames = new Set(
        existingNames.map(name => name.trim().toLowerCase()),
    )

    let syllableCount = Math.floor(Math.random() * 2)
    let name = generateName(syllableCount)

    while (usedNames.has(name.toLowerCase())) {
        syllableCount++
        name = generateName(syllableCount)
    }

    return name
}

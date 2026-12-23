# Rock Paper Scissors

[Play the game](https://itransition-task4-one.vercel.app/)

A single-player browser game that starts with Rock, Paper and Scissors.

## Tech stack

I used JavaScript and React for the interface, Vite for development and builds, Tailwind CSS for styling, and dnd-kit for drag-and-drop. The game runs entirely in the browser and uses the Web Crypto API.

## Design decisions

**Move names.** I wanted the default names to be easy to pronounce, even when the player adds a lot of moves. Picking from a fixed list of complete names would eventually exhaust the list. In [moveGenerator.js](src/game/moveGenerator.js), I combine a random prefix, optional syllables and a suffix. For example, `Val` + `or` + `is` gives `Valoris`. If a name is already taken, the generator tries again with an extra syllable. 

**Game rules.** I treat the move list as a circle. With five moves, the first beats the last two and loses to the next two. Both the preview and the round result use the same [function](src/game/rules.js), so they stay consistent after reordering.

**Fair play.** [useGame.js](src/hooks/useGame.js) waits for the computer’s commitment before enabling the move buttons. To verify a round, save the displayed HMAC before playing. Afterward, recompute HMAC-SHA-256 using the revealed key decoded from hex and the computer’s exact move name encoded as UTF-8. A match confirms the revealed move is consistent with the original commitment.

## Run locally

With Node.js 22.12+ or 24 and npm installed, run the following from the project root.

```sh
npm ci
npm run dev
```

Run `npm test` to check the game rules or `npm run build` to create the production build in `dist/`.

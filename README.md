# Game Night

Party games for a TV and phones. Open a game on the computer connected to the TV; friends scan the QR code and play from their phones. No apps, no accounts.

| Folder | Game |
| --- | --- |
| `doodle-relay/` | Doodle Relay: write, draw and guess chains |
| `paint-pile/` | Paint Pile: match colors and numbers |
| `poker-night/` | Poker Night: Texas Hold'em with play chips |
| `casino-night/` | Casino Night: blackjack, roulette and dice with play chips |
| `couch-crew/` | Couch Crew pack: Odd Brush Out, Tall Tales, Mole Hunt, Cup & Bluff, Thin Ice |

The root `index.html` is the game menu.

Phones and the TV pass messages through a free public relay (MQTT over secure WebSockets). Messages are encrypted with a key made from the room code, and nothing is stored. Play chips only, never real money.

# Doodle Relay

A draw-and-guess party game for a TV and phones.

1. Open the game on a computer connected to the TV.
2. Friends scan the QR code on screen and type their names.
3. Everyone writes a starter word, then it's passed along: draw it, guess it, draw that...
4. Watch every chain unfold on the TV at the end.

Phones and the TV pass messages through a free public relay (MQTT over secure WebSockets). Messages are encrypted with a key made from the room code, and nothing is stored.

# Jahrgang

Musik-Partyspiel im Browser: Hörprobe anhören und den Song an der richtigen Stelle im eigenen Zeitstrahl einsortieren. Für 2 bis 8 Teams, jedes Team mit eigenem Handy.

- `index.html`: das Spiel
- `songs.js`: Songliste, eine Zeile pro Song (`Jahr|Titel|Interpret`), und die Editionen
- `previews.json`: Links zu den Hörproben, wird von der Action „Hörproben aktualisieren“ erzeugt

Der Spielstand liegt auf dem Handy, das das Spiel erstellt hat, und wird über einen öffentlichen MQTT-Broker (Eclipse, ersatzweise EMQX oder HiveMQ) verteilt. Deshalb keine vollen Namen verwenden. Die Hörproben kommen von Apple.

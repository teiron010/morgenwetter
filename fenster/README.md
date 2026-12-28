# Das Fenster für OpenPaper L

1. ZIP entpacken. In GitHub im Repository **morgenwetter** einen neuen Ordner **fenster** verwenden. Den gesamten Ordner samt Bildern, JS, HTML und JSON in den veröffentlichten GitHub-Pages-Bereich hochladen. Bestehende Wetterdateien im Hauptordner bleiben erhalten.
2. Nach dem GitHub-Pages-Deployment die Adresse https://teiron010.github.io/morgenwetter/fenster/index.html?motiv=Tokyo öffnen. Das Bild sollte erscheinen.
3. In der paperlesspaper-App OpenIntegration aufrufen, https://teiron010.github.io/morgenwetter/fenster/plan.json eintragen und **Laden** wählen. config.json ist eine identische Alternative.
4. Bei „Ausblick“ **Täglich wechseln** oder ein festes Motiv wählen. Farbe aktivieren. Für den täglichen Wechsel eine Aktualisierung kurz nach 06:00 Uhr deutscher Zeit einplanen, beispielsweise 06:05 Uhr. Das Gerät zeigt das neue Bild erst nach einem erneuten Abruf an.
5. Die Motive wiederholen sich nach 24 Tagen. Ein fest gewählter Ort bleibt bestehen. Hoch- und Querformat werden automatisch angepasst.

## Vorschau

index.html lokal im Browser öffnen. Mit ?motiv=1 bis ?motiv=24 oder ?motiv=Tokyo lassen sich einzelne Ansichten testen. Tokyo ist Nummer 9. Die Motive sind künstlerische Interpretationen. Alle Bilder liegen lokal im Paket. Es werden keine API-Schlüssel benötigt.

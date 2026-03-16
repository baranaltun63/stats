export default function handler(req, res) {
  const { user, channel, wt, wtrank } = req.query;

  if (!user || !channel) {
    return res.status(400).send("Fehler: User oder Channel fehlt!");
  }

  // Wir rufen die Followage von einer stabilen API ab
  const followageUrl = `https://decapi.me/twitch/followage/${channel}/${user}?lang=de`;

  // Da wir in einer Vercel-Funktion sind, können wir die Followage direkt abgreifen
  fetch(followageUrl)
    .then(response => response.text())
    .then(faText => {
      const cleanFA = faText.includes("does not follow") ? "Folgt nicht" : faText;
      
      // Hier bauen wir deine Wunsch-Zeile zusammen
      const responseText = `${user} | FA: ${cleanFA} | WT: ${wt || '0h'} | WT-Rang: ${wtrank || 'n/a'}`;
      
      res.status(200).send(responseText);
    })
    .catch(() => {
      res.status(500).send("Fehler beim Abrufen der Daten");
    });
}

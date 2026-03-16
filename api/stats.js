export default function handler(req, res) {
  const { user, channel, wt, wtrank } = req.query;

  if (!user || !channel) {
    return res.status(400).send("Fehler: User oder Channel fehlt!");
  }

  // Dein persönlicher Token von DecAPI
  const token = "IOG4pLwnTTi0m8OWBsTsvLnIJvPWTYhMPiIln4gB";
  
  // Die URL jetzt MIT dem Token am Ende
  const followageUrl = `https://decapi.me/twitch/followage/${channel}/${user}?lang=de&token=${token}`;

  fetch(followageUrl)
    .then(response => response.text())
    .then(faText => {
      // Prüfen, ob der User dem Kanal überhaupt folgt
      const cleanFA = faText.toLowerCase().includes("does not follow") ? "Folgt nicht" : faText;
      
      const responseText = `${user} | FA: ${cleanFA} | WT: ${wt || '0h'} | WT-Rang: ${wtrank || 'n/a'}`;
      
      res.status(200).send(responseText);
    })
    .catch(() => {
      res.status(500).send("Fehler beim Abrufen der Daten");
    });
}

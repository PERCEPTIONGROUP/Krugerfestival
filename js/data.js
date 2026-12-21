/* Krugerfestival — inhoud. Bio's uit de programmabrochure. */
window.KF = {
  start: '2027-05-15T16:00:00+02:00', // placeholder uur
  days: {
    za: { short: 'Za 15 mei', long: 'Zaterdag 15 mei' },
    zo: { short: 'Zo 16 mei', long: 'Zondag 16 mei' }
  },
  // hidden: true = nog niet bekendgemaakt (naam '?', geen foto, geen info)
  artists: [
    {
      slug: 'bart-peeters', focus: [46, 40], name: 'Bart Peeters', day: 'za', home: true,
      bio: 'Zanger, muzikant en presentator Bart Peeters is al decennia een van de bekendste en meest geliefde artiesten van Vlaanderen. Met zijn band brengt hij een concert vol meezingers uit zijn rijke repertoire, met de humor, de spontaniteit en het vakmanschap waarvoor het publiek hem al jaren in het hart sluit.',
      links: {"website": "https://www.bartpeeters.net/", "instagram": "https://www.instagram.com/bart_peeters_officieel/", "facebook": "https://www.facebook.com/bartpeetersofficieel/", "tiktok": "https://www.tiktok.com/@bart_peeters_officieel", "youtube": "https://www.youtube.com/@BartPeetersOfficieel", "spotify": "https://open.spotify.com/artist/1LsW7KoHTgRLcZ7Jwt79MR"}, credit: 'Foto: ItsNyoty, CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      slug: 'average-rob', focus: [45, 35], name: 'Average Rob', day: 'zo', home: true,
      sub: 'DJ-set',
      bio: 'Average Rob komt naar de Kruger met een DJ-set vol feestmuziek, meezingers en hits van toen en nu.',
      links: {"website": "https://averagerob.com/", "instagram": "https://www.instagram.com/averagerob/"}
    },
    { slug: 'binnenkort-1', name: '?', day: 'za', hidden: true, home: true },
    { slug: 'binnenkort-2', name: '?', day: 'za', hidden: true, home: true },
    { slug: 'binnenkort-3', name: '?', day: 'zo', hidden: true, home: true },
    { slug: 'binnenkort-4', name: '?', day: 'zo', hidden: true, home: true },
    { slug: 'binnenkort-5', name: '?', day: 'zo', hidden: true, home: true },
    { slug: 'binnenkort-6', name: '?', day: 'zo', hidden: true, home: false },
    { slug: 'binnenkort-7', name: '?', day: 'zo', hidden: true, home: false },
    { slug: 'binnenkort-8', name: '?', day: 'zo', hidden: true, home: false }
  ],
  // Placeholders: sponsors van De Kaaifeesten (kaaifeesten.be)
  /* Per partner: name (verplicht), url (website), info (korte tekst), logo (pad naar afbeelding).
     Met info opent een venster; met alleen url gaat de klik rechtstreeks naar de website. */
  partners: [
    { name: 'Steyaert-Heene', url: 'https://www.steyaertheene.be/', logo: 'assets/partners/steyaert-heene.png' },
    { name: 'Adrem Keukens', url: 'https://www.adremkeukens.be/', logo: 'assets/partners/adrem-keukens.svg' },
    { name: 'Leonidas', url: 'https://www.leonidas.com/', logo: 'assets/partners/leonidas.png' },
    { name: 'Hubo', logo: 'assets/partners/hubo.png' },
    { name: 'Stad Eeklo', url: 'https://www.eeklo.be', logo: 'assets/partners/stad-eeklo.png', info: 'Krugerfestival vindt plaats op de Kruger, in het hart van Eeklo.' },
    { name: 'Christiaens' },
    { name: 'Van Steenberge' },
    { name: 'Flandria' },
    { name: '3T Team' },
    { name: 'Buyck' },
    { name: 'De Zutter-Zoon' },
    { name: 'Matuzszak' },
    { name: 'Smet Uitvaart' },
    { name: 'Taptoe' },
    { name: 'DD Projectbouw' },
    { name: 'Tieberghien' },
    { name: 'Ghyselink' },
    { name: 'Kantoor Van De Woestijne' },
    { name: 'Flanders Fruit' },
    { name: 'Moeder Madlin' }
  ],
  sponsorUrl: 'https://kaaifeesten.be/contact'
};

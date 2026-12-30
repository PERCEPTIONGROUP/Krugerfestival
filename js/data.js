/* Krugerfestival — inhoud. Bio's uit de programmabrochure. */
window.KF = {
  start: '2027-05-15T19:00:00+02:00', // deuren open, zoals in de FAQ
  days: {
    za: { short: 'Za 15 mei', long: 'Zaterdag 15 mei' },
    zo: { short: 'Zo 16 mei', long: 'Zondag 16 mei' }
  },
  // hidden: true = nog niet bekendgemaakt (naam '?', geen foto, geen info)
  artists: [
    {
      slug: 'bart-peeters', focus: [62, 24], name: 'Bart Peeters', day: 'za', home: true,
      bio: 'Zanger, muzikant en presentator Bart Peeters is al decennia een van de bekendste en meest geliefde artiesten van Vlaanderen. Met zijn band brengt hij een concert vol meezingers uit zijn rijke repertoire, met de humor, de spontaniteit en het vakmanschap waarvoor het publiek hem al jaren in het hart sluit.',
      links: {"website": "https://www.bartpeeters.net/", "instagram": "https://www.instagram.com/bart_peeters_officieel/", "facebook": "https://www.facebook.com/bartpeetersofficieel/", "tiktok": "https://www.tiktok.com/@bart_peeters_officieel", "youtube": "https://www.youtube.com/@BartPeetersOfficieel", "spotify": "https://open.spotify.com/artist/1LsW7KoHTgRLcZ7Jwt79MR"}
    },
    {
      slug: 'average-rob', focus: [42, 30], name: 'Average Rob & Omdat Het Kan', day: 'zo', home: true,
      sub: 'DJ-set',
      bio: 'Average Rob & Omdat Het Kan komen naar Krugershopping met een DJ-set vol feestmuziek, meezingers en hits van toen en nu.',
      links: {"website": "https://averagerob.com/", "instagram": "https://www.instagram.com/averagerob/", "facebook": "https://www.facebook.com/TheAverageRob", "tiktok": "https://www.tiktok.com/@averagerob", "youtube": "https://www.youtube.com/averagerob", "spotify": "https://open.spotify.com/artist/1mEx53KMpnvYeAaAtFu0Fp"}, credit: 'Foto: Damon De Backer'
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
  // Logo's in assets/sponsors/. partners = hoofdsponsors (logoband + groot op sponsors.html), sponsors = de rest.
  partners: [
    { name: 'Steyaert-Heene', logo: 'steyaert-heene.png', url: 'https://www.steyaertheene.be/' },
    { name: 'Adrem Keukens', logo: 'adrem-keukens.svg', url: 'https://www.adremkeukens.be/' },
    { name: 'Leonidas Eeklo', logo: 'leonidas-eeklo.png', url: 'https://www.leonidas.com/' },
    { name: 'J. Christiaens', logo: 'christiaens.png', url: 'https://www.metaalchristiaens.be/' },
    { name: 'Stad Eeklo', logo: 'stad-eeklo.png', url: 'https://www.eeklo.be/' }
  ],
  // Partners: kleiner dan de sponsors, zonder link. Lege lijst = sectie verborgen.
  kleinePartners: [],
  sponsors: [
    { name: 'Brouwerij Van Steenberge NV', logo: 'van-steenberge.svg', url: 'https://www.vansteenberge.com/' },
    { name: 'Flandria Drinks BV', logo: 'flandria-drinks.png', url: 'https://flandria-drinks.be/' },
    { name: '3T Team', logo: '3t-team.png', url: 'https://www.3tteam.be/' },
    { name: 'Victor Buyck Steel Construction NV', logo: 'victor-buyck.png', url: 'https://victorbuyck.be/' },
    { name: 'De Sutter A. en Zoon NV', logo: 'de-sutter-man.png', url: 'https://desutter-man.be/' },
    { name: 'Optiek Matuszczak', logo: 'matuszczak.png', url: 'https://www.matuszczak.be/' },
    { name: 'Hubo Eeklo', logo: 'hubo.png', url: 'https://www.hubo.be/nl/winkels/eeklo/' },
    { name: 'Smet Uitvaart BV', logo: 'smet-uitvaart.svg', url: 'https://smet-uitvaart.eu/' },
    { name: 'Publi Taptoe NV', logo: 'taptoe.png', url: 'https://taptoe.be/' },
    { name: 'DD Projectbouw BV', logo: 'dd-projectbouw.png', url: 'https://ddprojectbouw.be/' },
    { name: 'Rouwcentrum Tieberghien BV', logo: 'tieberghien-rouwcentrum.jpg', url: 'https://www.rouwcentrum-tieberghien.be/' },
    { name: 'Sparrenhof BV', logo: 'sparrenhof.png', url: 'https://feestzaalsparrenhof.be/' },
    { name: 'Garage Ghyselinck BV', logo: 'garage-ghyselinck-mb.png', url: 'https://www.garageghyselinck.be/' },
    { name: 'Kantoor Van De Woestijne - De Boever', logo: 'van-de-woestijne.png' },
    { name: 'Flanders Fruit', logo: 'flanders-fruit.svg', url: 'https://flandersfruit.be/' },
    { name: 'Studio Perception', logo: 'studio-perception.svg', url: 'https://www.studio-perception.be' }
  ],
  sponsorUrl: 'contact.html?onderwerp=brochure'
};

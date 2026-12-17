/* Krugerfestival — inhoud. Bio's uit de programmabrochure. */
window.KF = {
  start: '2027-05-15T16:00:00+02:00', // placeholder uur
  days: {
    za: { short: 'Za 15 mei', long: 'Zaterdag 15 mei' },
    zo: { short: 'Zo 16 mei', long: 'Zondag 16 mei' }
  },
  artists: [
    {
      slug: 'maksim', focus: [47, 25], name: 'Maksim', day: 'za', home: true,
      bio: 'Maksim Stojanac werd bekend met zijn hoofdrol in de Ketnetreeks #LikeMe. Hij won Tulpen uit Amsterdam en stal de harten van heel Vlaanderen als de Leeuw in The Masked Singer. Zijn debuutalbum, Vlaamse pop met een r&b-randje, stond op 1 in de Ultratop, met hits als “Onder invloed” en “Leef voor jou”. In 2024 won hij met Hannah Mae de Zomerhit van Radio 2 met “Ik wil dat je liegt”.',
      links: {"instagram": "https://www.instagram.com/maksimstojanac/", "facebook": "https://www.facebook.com/maksim.stojanac1", "tiktok": "https://www.tiktok.com/@maksim.stjc", "youtube": "https://www.youtube.com/@maksim.stojanac", "spotify": "https://open.spotify.com/artist/5ncHUtKhiVsHlugFN0DCDl"}
    },
    {
      slug: 'bart-peeters', focus: [46, 40], name: 'Bart Peeters', day: 'za', home: true,
      bio: 'Zanger, muzikant en presentator Bart Peeters is al decennia een van de bekendste en meest geliefde artiesten van Vlaanderen. Met zijn band brengt hij een concert vol meezingers uit zijn rijke repertoire, met de humor, de spontaniteit en het vakmanschap waarvoor het publiek hem al jaren in het hart sluit.',
      links: {"website": "https://www.bartpeeters.net/", "instagram": "https://www.instagram.com/bart_peeters_officieel/", "facebook": "https://www.facebook.com/bartpeetersofficieel/", "tiktok": "https://www.tiktok.com/@bart_peeters_officieel", "youtube": "https://www.youtube.com/@BartPeetersOfficieel", "spotify": "https://open.spotify.com/artist/1LsW7KoHTgRLcZ7Jwt79MR"}, credit: 'Foto: ItsNyoty, CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      slug: 'les-truttes', focus: [50, 24], name: 'Les Truttes', day: 'za', home: true,
      bio: 'Les Truttes zijn een Belgische live- en coverband die bekende hits ombouwen tot een energieke show. Zang, live muzikanten, opvallende kostuums en theatrale acts vormen samen een mix van muziek, humor en spektakel. Een muzikale reis vol verrassingen, waarbij geen enkel genre veilig is voor hun unieke interpretatie: een hitmachine aan een moordend tempo.',
      links: {"website": "https://www.lestruttes.be/", "instagram": "https://www.instagram.com/lestruttes/", "facebook": "https://www.facebook.com/lestruttes", "youtube": "https://www.youtube.com/@LT_lestruttes"}
    },
    {
      slug: 'mamas-jasje', focus: [41, 21], name: 'Mama’s Jasje', day: 'zo', home: true,
      bio: 'Met meer dan dertig jaar op de teller en een indrukwekkende reeks klassiekers is Mama’s Jasje een monument in de Vlaamse muziek. Peter Vanlaet verbindt moeiteloos generaties met zijn karaktervolle stem en tijdloze hits als “Als de dag van toen”, “Zo ver weg” en “Teken van leven”. Nederlandstalige klassiekers die iedereen van begin tot eind meezingt.',
      links: {"website": "https://mamasjasje.com/", "instagram": "https://www.instagram.com/mamasjasjeofficial/", "facebook": "https://www.facebook.com/mamasjasjeofficial", "youtube": "https://www.youtube.com/channel/UCRLAmChrQDLZSgeBD7cCiXQ", "spotify": "https://open.spotify.com/artist/1e4opLDDJ52zacE50hm2sv"}
    },
    {
      slug: 'magnificent-collective', focus: [50, 42], name: 'The Magnificent Collective', day: 'zo', home: true,
      sub: 'met Natalia, Metejoor & LEEZ',
      guests: ['natalia', 'metejoor', 'leez'],
      bio: 'Een veertienkoppige Belgische liveband die live-instrumenten en krachtige vocals samenbrengt in een dynamische show. Voor elk event stelt het collectief een muzikale ervaring op maat samen. In Eeklo met als gasten Natalia, Metejoor en LEEZ.',
      links: {"instagram": "https://www.instagram.com/themagnificentcollective/", "facebook": "https://www.facebook.com/themagnificentcollective/"}
    },
    {
      slug: 'natalia', focus: [37, 9], name: 'Natalia', day: 'zo', guestOf: 'magnificent-collective',
      bio: 'Heel Vlaanderen leerde Natalia kennen in de talentenjacht Idool. Na de finale bracht ze in 2003 haar single “Without You” uit, en de rest is geschiedenis: acht studioalbums, drie livealbums, 45 singles en ontelbare concerten. Een van de sterkste stemmen van Vlaanderen.',
      links: {"website": "https://www.natalia.be/", "instagram": "https://www.instagram.com/nataliamusic/", "facebook": "https://www.facebook.com/Nataliamusicofficial/", "tiktok": "https://www.tiktok.com/@natalia.druyts", "youtube": "https://www.youtube.com/@nataliamusic_be", "spotify": "https://open.spotify.com/artist/2ngqIbDud3EeLNAdrZCWyN"}
    },
    {
      slug: 'metejoor', focus: [50, 23], name: 'Metejoor', day: 'zo', guestOf: 'magnificent-collective',
      bio: 'Metejoor (Joris Van Rossem) scoorde in 2017 meteen met zijn eerste single “Ik hou van jou”. Later volgden onder meer “1 op een miljoen” met Babet, “Wat wil je van mij” met Hannah Mae en “Dit is wat mijn mama zei”. Een knallend live optreden.',
      links: {"website": "https://www.metejoor.be/", "instagram": "https://www.instagram.com/metejoor/", "facebook": "https://www.facebook.com/metejoor/", "tiktok": "https://www.tiktok.com/@metejoor", "youtube": "https://www.youtube.com/channel/UCLFnZhAdnARY143obvs0Zvw", "spotify": "https://open.spotify.com/artist/7hdCH3dJ27WvUbo00gAMwE"}
    },
    {
      slug: 'leez', focus: [39, 42], name: 'LEEZ', day: 'zo', guestOf: 'magnificent-collective',
      bio: 'LEEZ is de artiestennaam van Lisa Van Rossem, de zus van Metejoor. Ze nam in 2016 deel aan The Voice van Vlaanderen en bouwde een eigen zangcarrière op. Haar Engelstalige pop combineert een krachtige stem met persoonlijke teksten; met “Perfectly Imperfect” nam ze deel aan Eurosong 2025.',
      links: {"instagram": "https://www.instagram.com/lisavanrossem/", "facebook": "https://www.facebook.com/LEEZofficialmusic/", "tiktok": "https://www.tiktok.com/@leezofficial", "youtube": "https://www.youtube.com/@LEEZVEVO-ye9jm", "spotify": "https://open.spotify.com/artist/1HM97QoNxOsRwFJ9x9Nbig"}
    },
    {
      slug: 'omdat-het-kan-average-rob', focus: [45, 35], name: 'Omdat Het Kan & Average Rob', day: 'zo', home: true,
      sub: 'DJ-set',
      bio: 'Omdat Het Kan en Average Rob bundelen de krachten voor een DJ-set vol feestmuziek, meezingers en hits van toen en nu: de ideale afsluiter van de avond.',
      links: {"website": "https://www.omdathetkan.be/", "instagram": "https://www.instagram.com/omdathetkan/", "facebook": "https://www.facebook.com/omdathetkandj", "tiktok": "https://www.tiktok.com/@omdathetkan", "youtube": "https://www.youtube.com/@omdathetkandj", "spotify": "https://open.spotify.com/artist/2F0R31A3u4zGhd2uzxKigJ"}, acts: [{"name": "Omdat Het Kan Soundsystem", "instagram": "https://www.instagram.com/omdathetkan/", "website": "https://www.omdathetkan.be/"}, {"name": "Average Rob", "instagram": "https://www.instagram.com/averagerob/", "website": "https://averagerob.com/"}]
    },
    {
      slug: 'dave-danny', focus: [50, 13], name: 'Dave & Danny', day: 'zo', home: true,
      sub: 'tussen de optredens',
      bio: 'Met Dave & Danny is het altijd feest. Het duo neemt elk publiek mee op een muzikale reis vol herkenbare knallers, van tijdloze klassiekers tot de hits van vandaag. Live en à la minute: interactie, verrassingen en gekke momenten.',
      links: {"website": "https://www.dave-danny.be/", "instagram": "https://www.instagram.com/dave_and_danny/", "facebook": "https://www.facebook.com/DaveandDanny", "tiktok": "https://www.tiktok.com/@dave_and_danny", "youtube": "https://www.youtube.com/@DaveDanny"}
    }
  ],
  // Placeholders: sponsors van De Kaaifeesten (kaaifeesten.be)
  /* Per partner: name (verplicht), url (website), info (korte tekst), logo (pad naar afbeelding).
     Met info opent een venster; met alleen url gaat de klik rechtstreeks naar de website. */
  partners: [
    { name: 'Stad Eeklo', url: 'https://www.eeklo.be', info: 'Krugerfestival vindt plaats op de Kruger, in het hart van Eeklo.' },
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

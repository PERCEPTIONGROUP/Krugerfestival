/* Krugerfestival — inhoud. Enkel bekendgemaakte artiesten met naam. */
window.KF = {
  start: '2027-05-15T16:00:00+02:00', // placeholder uur
  days: {
    za: { short: 'Za 15 mei', long: 'Zaterdag 15 mei' },
    zo: { short: 'Zo 16 mei', long: 'Zondag 16 mei' }
  },
  // hidden: true = nog niet bekendgemaakt (naam '?', vervaagde foto, geen info)
  artists: [
    {
      slug: 'maksim', name: 'Maksim', day: 'za', home: true,
      bio: 'Maksim Stojanac werd bekend met zijn hoofdrol in de Ketnetreeks #LikeMe. Hij won Tulpen uit Amsterdam en stal de harten van heel Vlaanderen als de Leeuw in The Masked Singer. Zijn debuutalbum, Vlaamse pop met een r&b-randje, stond op 1 in de Ultratop, met hits als “Onder invloed” en “Leef voor jou”. In 2024 won hij met Hannah Mae de Zomerhit van Radio 2 met “Ik wil dat je liegt”.',
      links: {"instagram": "https://www.instagram.com/maksimstojanac/", "facebook": "https://www.facebook.com/maksim.stojanac1", "tiktok": "https://www.tiktok.com/@maksim.stjc", "youtube": "https://www.youtube.com/@maksim.stojanac", "spotify": "https://open.spotify.com/artist/5ncHUtKhiVsHlugFN0DCDl"}
    },
    { slug: 'binnenkort-1', name: '?', day: 'za', hidden: true, home: true },
    {
      slug: 'les-truttes', name: 'Les Truttes', day: 'za', home: true,
      bio: 'Les Truttes zijn een Belgische live- en coverband die bekende hits ombouwen tot een energieke show. Zang, live muzikanten, opvallende kostuums en theatrale acts vormen samen een mix van muziek, humor en spektakel. Een muzikale reis vol verrassingen, waarbij geen enkel genre veilig is voor hun unieke interpretatie: een hitmachine aan een moordend tempo.',
      links: {"website": "https://www.lestruttes.be/", "instagram": "https://www.instagram.com/lestruttes/", "facebook": "https://www.facebook.com/lestruttes", "youtube": "https://www.youtube.com/@LT_lestruttes"}
    },
    {
      slug: 'mamas-jasje', name: 'Mama’s Jasje', day: 'zo', home: true,
      bio: 'Met meer dan dertig jaar op de teller en een indrukwekkende reeks klassiekers is Mama’s Jasje een monument in de Vlaamse muziek. Peter Vanlaet verbindt moeiteloos generaties met zijn karaktervolle stem en tijdloze hits als “Als de dag van toen”, “Zo ver weg” en “Teken van leven”. Nederlandstalige klassiekers die iedereen van begin tot eind meezingt.',
      links: {"website": "https://mamasjasje.com/", "instagram": "https://www.instagram.com/mamasjasjeofficial/", "facebook": "https://www.facebook.com/mamasjasjeofficial", "youtube": "https://www.youtube.com/channel/UCRLAmChrQDLZSgeBD7cCiXQ", "spotify": "https://open.spotify.com/artist/1e4opLDDJ52zacE50hm2sv"}
    },
    { slug: 'binnenkort-2', name: '?', day: 'zo', hidden: true, home: true },
    { slug: 'binnenkort-3', name: '?', day: 'zo', hidden: true },
    { slug: 'binnenkort-4', name: '?', day: 'zo', hidden: true },
    { slug: 'binnenkort-5', name: '?', day: 'zo', hidden: true },
    { slug: 'binnenkort-6', name: '?', day: 'zo', hidden: true, home: true },
    { slug: 'binnenkort-7', name: '?', day: 'zo', hidden: true, home: true }
  ],
  // Placeholders: sponsors van De Kaaifeesten (kaaifeesten.be)
  partners: ['Stad Eeklo', 'Christiaens', 'Van Steenberge', 'Flandria', '3T Team', 'Buyck', 'De Zutter-Zoon', 'Matuzszak', 'Smet Uitvaart', 'Taptoe', 'DD Projectbouw', 'Tieberghien', 'Ghyselink', 'Kantoor Van De Woestijne', 'Flanders Fruit', 'Moeder Madlin']
};

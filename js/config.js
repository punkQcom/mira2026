// Joululahja 2026: all texts, clips and dates live here.
// Change anything in this file, push to GitHub, and the page updates in about a minute.
window.JOULU = {
  // Envelope text on the first screen
  recipient: 'Valtterille',

  // Doors open from this moment (Finnish time). Before it, the envelope shows a countdown.
  unlockAt: '2026-12-24T08:00:00+02:00',

  // Front-page song (YouTube video id). Starts at `start` seconds and loops back there
  // `cutEnd` seconds before the end of the video.
  song: { id: 'OR07r0ZMFb8', start: 40, cutEnd: 10 },

  // Optional real door-creak recording, e.g. 'assets/creak.m4a'. null = built-in sound.
  creakFile: null,

  // The doors, in opening order.
  //   number      the number painted on the door (default: its place in the list)
  //   clip.id     YouTube video id; clip.start / clip.end in seconds (end is optional)
  //   ticketAfter seconds until the ticket slides up even if the clip is still playing
  //   fx          animation under the icon: 'pop' | 'steam' | 'waves'
  //   line2 / tip optional second line, and the note shown when it is tapped
  doors: [
    {
      number: 24,
      title: 'Elokuvailta',
      clip: { id: 'yn63ofI3ZXY', start: 0 },
      ticketAfter: 60,
      icon: '🍿', fx: 'pop',
      line: 'Popcornit kahdelle, kiitos.',
      ticket: { text: 'Seuraava eepos isolla kankaalla. Sinä valitset elokuvan.', stub: 'Vuonna 2027' }
    }
  ]
};

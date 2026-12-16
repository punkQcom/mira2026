// Joululahja 2026: all texts, clips and dates live here.
// Change anything in this file, push to GitHub, and the page updates in about a minute.
window.JOULU = {
  // Envelope text on the first screen
  recipient: 'Miralle',

  // Doors open from this moment (Finnish time). Before it, the envelope shows a countdown.
  unlockAt: '2026-12-24T12:10:00+02:00',

  // Front-page song (YouTube video id). Starts at `start` seconds and loops back there
  // `cutEnd` seconds before the end of the video. cover: true = the video is just a still album
  // cover (a "Topic" channel track): show the whole cover in the middle instead of the video.
  // volume: 0–100 (100 = YouTube's full volume).
  song: { id: 'wQoPoYyk_ag', start: 0, cutEnd: 0, cover: true, volume: 50 },

  // Envelope-screen sound (YouTube video id), looped from `start` to `end` seconds.
  envelopeSound: { id: 'vOm8m1aue2Y', start: 30, end: 40 },

  // Optional real door-creak recording, e.g. 'assets/creak.m4a'. null = built-in sound.
  creakFile: null,

  // The doors, in opening order.
  //   number      the number painted on the door (default: its place in the list)
  //   clip.id     YouTube video id; clip.start / clip.end in seconds (end is optional); no clip = silent door
  //   ticketAfter seconds until the ticket slides up even if the clip is still playing
  //   fx          animation under the icon: 'pop' | 'steam' | 'waves' | 'money' | 'fly'
  //               ('money': a big 100 € note as the icon, and notes fluttering down the screen)
  //               ('fly': `image` as the icon, and copies of it flying across the screen)
  //   image       picture shown as the icon, e.g. 'assets/starman.jpg'
  //   line2 / tip optional second line, and the note shown when it is tapped
  doors: [
    {
      number: 24,
      title: 'Starman',
      // no clip yet: the door opens silently (add clip: { id: '…', start: 0 } for a video)
      ticketAfter: 60,
      fx: 'fly',
      image: 'assets/starman.jpg',
      line: 'Suomen Kansallisteatteri, Suuri näyttämö',
      line2: '19.03.2027, 18:30, Helsinki',
      ticket: { text: 'Helsinki, Suomen Kansallisteatteri, Suuri näyttämö', stub: '19.03.2027, 18:30' }
    }
  ]
};

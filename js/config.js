// Joululahja 2026: all texts, clips and dates live here.
// Change anything in this file, push to GitHub, and the page updates in about a minute.
window.JOULU = {
  // Envelope text on the first screen
  recipient: 'Miralle',

  // Doors open from this moment (Finnish time). Before it, the envelope shows a countdown.
  unlockAt: '2026-12-24T12:10:00+02:00',

  // Front-page song (YouTube video id). Starts at `start` seconds and loops back there at `end`
  // seconds (or, without `end`, `cutEnd` seconds before the end of the video). cover: true = the video is just a still album
  // cover (a "Topic" channel track): show the whole cover in the middle instead of the video.
  // volume: 0–100 (100 = YouTube's full volume). zoom: e.g. 1.04 enlarges the video 4% to hide
  // black edges that are part of the video itself.
  song: { id: 'pP5YoDcYHb4', start: 1, end: 164, cover: false, volume: 50, zoom: 1.04 },   // Joulupukin maa, 0:01–2:44

  // Envelope-screen sound (YouTube video id), looped from `start` to `end` seconds.
  envelopeSound: { id: 'vOm8m1aue2Y', start: 30, end: 40 },

  // Optional real door-creak recording, e.g. 'assets/creak.m4a'. null = built-in sound.
  creakFile: null,

  // The doors, in opening order.
  //   number      the number painted on the door (default: its place in the list)
  //   clip.id     YouTube video id; clip.start / clip.end in seconds (end is optional); no clip = silent door
  //   clip.loop   true = play start–end over and over instead of closing the door when it ends
  //   ticketAfter seconds until the ticket slides up even if the clip is still playing
  //   fx          animation under the icon: 'pop' | 'steam' | 'waves' | 'money' | 'fly'
  //               ('money': a big 100 € note as the icon, and notes fluttering down the screen)
  //               ('fly': `image` as the icon, and copies of it flying across the screen)
  //   image       picture shown as the icon, e.g. 'assets/starman.jpg'
  //   line2 / tip optional second line, and the note shown when it is tapped
  //   ticket      title (optional, default: the door's title), text, and stub (bottom left)
  doors: [
    {
      number: 24,
      title: 'Starman',
      clip: { id: 'EScLmWJs82I', start: 1, end: 216, loop: true },   // Coco Jamboo, 0:01–3:36
      ticketAfter: 8,
      fx: 'fly',
      image: 'assets/starman.jpg',
      line: 'Suomen Kansallisteatteri, Suuri näyttämö',
      line2: '19.03.2027, 18:30, Helsinki',
      ticket: { title: 'Starman – Martti Suosalo', text: 'Helsinki, Suomen Kansallisteatteri, Suuri näyttämö', stub: '19.03.2027, 18:30' }
    }
  ]
};

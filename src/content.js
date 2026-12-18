// ✏️ EDIT EVERYTHING HERE — all text, captions, dates and photos live in this one file.
// To swap a photo, replace the file in src/assets/ (keep the name) or change the import below.
import photo1 from './assets/photo1.jpg'
import photo2 from './assets/photo2.jpg'
import photo3 from './assets/photo3.jpg'
import photo4 from './assets/photo4.jpg'
import photo5 from './assets/photo5.jpg'
// Want a sixth photo? Add src/assets/photo6.jpg, import it, and add an item to `photos`.

export const couple = { a: 'Naveen', b: 'Nicole' }
export const WEDDING_DATE = '2023-12-19' // used for the live day counter
export const stats = { years: 3, months: 36 } // days are calculated from WEDDING_DATE

export const opening = {
  title: 'Three Years of Togetherness',
  subtitle: 'Celebrating 3 beautiful years of love, laughter and forever.',
  button: 'Open Your Anniversary Surprise ❤️',
}
export const hero = { title: 'Happy 3rd Wedding Anniversary!', tagline: 'Three years down, forever to go.' }

export const gallery = {
  heading: 'Our Beautiful Memories',
  intro: 'A few frames from the journey so far.',
}
// layout: 'cinema' = full-width, 'pair' = side-by-side cards, 'frame' = large gold-framed finale
export const photos = [
  { src: photo1, layout: 'cinema', title: 'Under the open sky', caption: 'Blue skies, tall trees and nowhere else to be but together.' },
  { src: photo2, layout: 'pair', title: 'Wherever we go', caption: 'Mumbai on wheels, matching smiles. Home is each other.' },
  { src: photo3, layout: 'pair', title: 'Sunny day, our favourite stage', caption: 'Sunglasses on, music in the air, hand on the hat.' },
  { src: photo4, layout: 'cinema', title: 'The brightest tree', caption: 'Tinsel, laughter and the best star on top.' },
  { src: photo5, layout: 'frame', title: 'Just us being us', caption: 'The silly faces are the ones we love most.' },
]

export const message = {
  heading: 'A little message from me',
  lines: [
    'Three years ago, two beautiful souls began a journey together, and today, it’s wonderful to see the memories, happiness and love you’ve created along the way.',
    'Naveen Bhai, seeing you build this beautiful life with Nicole makes me genuinely happy. May your journey together always be filled with laughter, understanding, endless adventures and countless reasons to smile.',
    'Wishing you both a lifetime of happiness, love and togetherness.',
    'Happy 3rd Anniversary, Naveen Bhai & Nicole! ❤️',
  ],
}

export const notes = {
  heading: 'Three Years. Countless Memories. One Beautiful Journey.',
  hint: 'Tap a card to open it',
  cards: [
    { icon: 'sprout', title: 'Year One', sub: 'The Beginning', text: 'Everything was new: a new home, new routines, and a love learning how to be a team. You started writing your story one ordinary, wonderful day at a time.' },
    { icon: 'compass', title: 'Year Two', sub: 'Growing Together', text: 'You found your rhythm. Adventures got bigger, laughs got louder, and you proved that the best part of any trip is who you take with you.' },
    { icon: 'infinity', title: 'Year Three', sub: 'Forever Stronger', text: 'Three years in, you are still each other’s favourite person. The best chapters are the ones you haven’t written yet.' },
  ],
}

export const finale = {
  wish: 'Here’s to the memories you’ve made, the dreams you’re chasing, and the beautiful forever waiting ahead.',
  names: 'Naveen & Nicole – Forever & Always ❤️',
  signature: 'With Love, Your Brother ❤️',
}

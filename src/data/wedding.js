// All client details for this card live here.
// An empty string (or null) hides that line or section on the card.
export const wedding = {
  bride: 'Akshara',
  groom: 'Shubham',

  // Family names: not received yet
  brideFamily: '',
  groomFamily: '',
  closingFamilies: '',

  dates: '25 · 26 · 27 January 2027',

  // Venue: not received yet. Example: { name: '', address: '', map: 'https://maps.app.goo.gl/...' }
  venue: { name: '', address: '', map: '' },

  events: {
    sangeet: { title: 'Sangeet', day: 'Monday', date: '25 January 2027', time: '7:30 PM onwards', venue: '' },
    bhog: { title: 'Bhog Sahib', day: 'Tuesday', date: '26 January 2027', time: '11:30 AM onwards', venue: '' },
    lunch: { title: 'Lunch', time: '1:30 PM onwards', venue: '' },
    carnival: { title: 'Carnival', day: 'Tuesday', date: '26 January 2027', time: '3:00 PM', venue: '' },
    wedding: { title: 'The Wedding Day', day: 'Wednesday', date: '27 January 2027' },
    mukut: { title: 'Mukut Bandhan', time: '9:00 AM', venue: '' },
    baarat: { title: 'Baarat', time: '11:00 AM', venue: '' },
    phere: { title: 'Phere', time: '2:00 PM', venue: '' },
    gala: { title: 'Wedding Gala', day: 'Wednesday', date: '27 January 2027', time: '9:00 PM onwards', venue: '' },
  },

  countdownTo: '2027-01-27T14:00:00+05:30',

  // RSVP WhatsApp number with country code, digits only. Empty = WhatsApp opens and the guest picks the chat.
  rsvpNumber: '',

  music: '/audio/wedding-music.mp3',
  photos: ['/photos/photo-1.webp', '/photos/photo-2.webp', '/photos/photo-3.webp'],
}

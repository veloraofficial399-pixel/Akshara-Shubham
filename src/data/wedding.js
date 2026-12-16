// All client details for this card live here.
// An empty string (or null) hides that line or section on the card.

// Maps are the client's own links.
const urwa = { name: 'Urwa Celebrations', map: 'https://maps.app.goo.gl/6DbLcseBvX8Zk3Kz7' }
const priya = { name: 'Priya Palace', map: 'https://maps.app.goo.gl/yCHiN9QhHn8hURd99' }
const vrindavan = { name: 'Vrindavan Lawn, Wardha', map: 'https://maps.app.goo.gl/hD9LVQMY57ykggfG6' }
const residence = { name: 'Residence', map: '' }

export const wedding = {
  groom: 'Shubham',
  bride: 'Akshara',

  groomFamily: {
    title: 'CA',
    grand: ['Grandson of', 'Late Shri Indarlalji &\nSmt. Sushilaji Vidhani'],
    child: ['Son of', 'Late Shri Anilji &\nSmt. Manishaji Vidhani'],
  },
  brideFamily: {
    title: 'CA',
    grand: ['Granddaughter of', 'Late Smt. Kamladevi &\nLate Shri Ratanlalji Kela'],
    child: ['Daughter of', 'Sau. Anuradha &\nShri Anil Kela'],
  },
  regards: ['Vidhani Family', 'Kela Family'],

  dates: '25 – 27 January 2027',

  events: {
    sangeet: { title: 'Sangeet', day: 'Monday', date: '25 January 2027', time: '7:30 PM onwards', venue: vrindavan },
    bhog: { title: 'Bhog Sahib', day: 'Tuesday', date: '26 January 2027', time: '11:30 AM', venue: residence },
    lunch: { title: 'Lunch', time: '1:00 PM', venue: residence },
    carnival: { title: 'Carnival', day: 'Tuesday', date: '26 January 2027', time: '3:00 PM', venue: urwa },
    wedding: { title: 'The Wedding Day', day: 'Wednesday', date: '27 January 2027' },
    mukut: { title: 'Mukut Bandhan', time: '9:00 AM', venue: priya },
    baarat: { title: 'Baarat Aagman', time: '11:00 AM', venue: priya },
    varmala: { title: 'Varmala & Vivaah Sanskar', time: '2:00 PM', venue: urwa },
    gala: { title: 'Wedding Gala', day: 'Wednesday', date: '27 January 2027', time: '9:00 PM onwards', venue: priya },
  },

  // What the venue keepsake lists
  venues: [
    { ...vrindavan, functions: 'Sangeet' },
    { ...urwa, functions: 'Carnival, Varmala & Vivaah Sanskar' },
    { ...priya, functions: 'Mukut Bandhan, Baarat Aagman, Wedding Gala' },
  ],

  countdownTo: '2027-01-27T14:00:00+05:30',

  // RSVP WhatsApp number with country code, digits only. Empty = WhatsApp opens and the guest picks the chat.
  rsvpNumber: '',

  music: '/audio/our-song.mp3',

  // Story text is the client's own, word for word.
  story: [
    {
      title: 'The Beginning',
      when: '2017 – 2019',
      photos: ['1a', '1b'],
      text: 'It all started with an effortless friendship back in 2017. Little did we know, two years later during our CA articleship days in Pune, friendship would quietly turn into forever. (September 2019)',
    },
    {
      title: 'The Twist & The Grind',
      photos: ['2a', '2b'],
      text: 'Just as our story began, life took us to different cities—from Pune to Nagpur. Between endless study sessions, audit deadlines, and cheering each other on from afar, we finally conquered our CA Finals together!',
    },
    {
      title: 'Mumbai to Nagpur',
      when: '6.5 Years of LDR',
      photos: ['3a', '3b', '3c'],
      text: 'Trading textbooks for careers, she took on Mumbai while I built my practice in Nagpur. For over six years, our love lived in late-night calls, weekend flight tickets, and counting down the days until the next hello.',
    },
    {
      title: 'Making It Official',
      when: 'September 2026',
      photos: ['4a'],
      text: 'After seven years of patience, growth, and bridging the distance, we finally put a ring on it in September 2026—turning years of "see you soon" into a lifetime of "never apart."',
    },
    {
      title: 'The Next Chapter',
      photos: ['5a', '5b'],
      text: 'From study partners to life partners, our favorite chapter begins now. We can’t wait to celebrate our wedding with the people who cheered us on every step of the way!',
    },
  ],

  // Sangeet (cocktail) and Carnival (pastels) are the client's. The rest are our suggestions, waiting for their OK.
  wardrobe: [
    { day: 'Monday, 25 January', looks: [
      { art: 'sangeet', name: 'Sangeet', theme: 'Cocktail Glam', colors: ['#8e3b55', '#1f2f52', '#c9a0a0', '#c8ccd4'], her: 'One-piece cocktail dresses and gowns', him: 'Dinner jackets and sharp suits' },
    ] },
    { day: 'Tuesday, 26 January', looks: [
      { art: 'bhog', name: 'Bhog Sahib & Lunch', theme: 'Ivory & Saffron', colors: ['#f6ecd6', '#f2a52b', '#e9c98a'], her: 'Simple suits or sarees, with a dupatta for the head', him: 'Kurta pyjama, with a stole or handkerchief for the head' },
      { art: 'carnival', name: 'Carnival', theme: 'Pretty in Pastels', colors: ['#c9b6e4', '#f8c9cf', '#bfe0cb', '#fbe3a6'], her: 'Flowy pastel dresses and comfortable shoes', him: 'Light linen shirts and kurtas in pastels' },
    ] },
    { day: 'Wednesday, 27 January', looks: [
      { art: 'baarat', name: 'Mukut Bandhan & Baarat', theme: 'Bright & Festive', colors: ['#d81b73', '#f28a1c', '#1fa3b5', '#f2c230'], her: 'Anarkalis, suits and bright dupattas', him: 'Kurtas with festive waistcoats' },
      { art: 'varmala', name: 'Varmala & Vivaah', theme: 'Royal Traditional', colors: ['#a31f2b', '#d7ad5a', '#f4e8cf'], her: 'Lehengas and silk sarees', him: 'Sherwanis and bandhgalas' },
      { art: 'gala', name: 'Wedding Gala', theme: 'Black & Champagne', colors: ['#16130f', '#d9bf8c', '#f3e7cf'], her: 'Evening gowns and shimmer sarees', him: 'Tuxedos and black bandhgalas' },
    ] },
  ],
}

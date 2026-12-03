const I = '/images/'
export const img = (name) => `${I}${name}`

export const navLinks = ['home', 'hotels', 'restaurants', 'tours', 'destinations', 'activities', 'contact']

export const destinations = [
  { name: 'Big Sur', sub: 'California, USA', img: 'dest-1.png' },
  { name: 'Prescott', sub: 'Arizona, USA', img: 'dest-2.png' },
  { name: 'Fort Mayers', sub: 'Florida, USA', img: 'dest-3.png' },
  { name: 'Tucson', sub: 'Arizona, USA', img: 'dest-4.png' },
  { name: 'St. Joseph', sub: 'Michigan, USA', img: 'dest-5.png' },
  { name: 'Madrid', sub: 'Spain', img: 'dest-6.png' },
]

export const hotels = [
  { name: 'Monastero Santa Rosa Hotel & Spa', place: 'Salerno, Italy', rating: 5, img: 'hotel-1.png', pin: 'pin-1.svg', star: 'star-fill-1.svg' },
  { name: 'Grand Hotel Tremezzo', place: 'Lake Como, Italy', rating: 3, img: 'hotel-2.png', pin: 'pin-2.svg', star: 'star-fill-2.svg' },
  { name: 'The Oberoi Udaivilas, Udaipur', place: 'Udaipur, India', rating: 4, img: 'hotel-3.png', pin: 'pin-2.svg', star: 'star-fill-2.svg' },
  { name: 'AKA Beverly Hills', place: 'Los Angeles, United States', rating: 3, img: 'hotel-4.png', pin: 'pin-2.svg', star: 'star-fill-2.svg' },
]

export const tips = [
  {
    title: 'East Village Ice Cream Crawl',
    text: "We will stop at five different world-class ice cream shops on this 1.5 mile 1.5 hour tour. At each ice cream store we'll explore the story behind the business and see what makes the ice cream unique as you savor every…",
    date: 'Today', author: 'Maria Philips', comments: 2, img: 'tip-1.png',
  },
  {
    title: 'Brooklyn Bridge cinematic photo walk',
    text: 'This experience takes place at the Brooklyn Bridge Park and Brooklyn Bridge, but I’m always open to capture clients at different locations upon request for an additional charge.',
    date: 'Today', author: 'James Calzoni', comments: 17, img: 'tip-2.png',
  },
]

export const activities = [
  { name: 'Sailing', img: 'activity-1.png' },
  { name: 'Climbing', img: 'activity-2.png' },
  { name: 'Skiing', img: 'activity-3.png' },
  { name: 'Hiking', img: 'activity-4.png' },
]

export const footerCols = [
  { title: 'About', links: ['About Us', 'Features', 'News', 'Menu'] },
  { title: 'Company', links: ['Why 2rism', 'Partner With Us', 'FAQ', 'Blog'] },
  { title: 'Support', links: ['Account', 'Support Center', 'Feedback', 'Contact Us'] },
]

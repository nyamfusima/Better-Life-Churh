/**
 * Central content store for Better Life Church ZA.
 * Items marked `placeholder: true` are DEMO CONTENT — replace with real
 * information supplied by the church before launch.
 */

export const church = {
  name: "Better Life Church ZA",
  tagline: "Making the Gospel Relevant",
  verse: "John 10:10 MSG",
  purposeLine: "Leading • Teaching • Fellowship • Caring",
  contact: {
    address: "2709 17th Street Emzinoni, Bethal, South Africa, 2310",
    addressPlaceholder: false,
    phone: "082 571 1015",
    phonePlaceholder: false,
    email: "vwshabangu123@gmail.com",
    emailPlaceholder: false,
    whatsapp: "082 571 1015",
    whatsappPlaceholder: false,
  },
  services: [
    { name: "Sunday Gathering", time: "Every Sunday 10AM", placeholder: false },
    { name: "Home Cell", time: "Tue 16h00 & Wed 17h00", placeholder: false },
    { name: "Pre-service Fellowship", time: "Tea & Coffee every Sunday @ 09h30", placeholder: false },
  ],
  // PLACEHOLDER social links — replace with the church's official pages.
  social: {
    facebook: { url: "https://www.facebook.com/profile.php?id=61590562926313", placeholder: false },
    instagram: { url: "", placeholder: true },
    youtube: { url: "", placeholder: true },
  },
};

export const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Ministries", to: "/ministries" },
  { label: "Sermons", to: "/sermons" },
  { label: "Events", to: "/events" },
  { label: "Give", to: "/give" },
  { label: "Contact", to: "/contact" },
] as const;

export const purposes = [
  {
    title: "Leading",
    body: "Helping people discover direction and grow in their walk with God.",
  },
  {
    title: "Teaching",
    body: "Creating opportunities to learn, understand Scripture and grow in faith.",
  },
  {
    title: "Fellowship",
    body: "Building genuine relationships and a strong sense of community.",
  },
  {
    title: "Caring",
    body: "Supporting, encouraging and serving people both inside and outside the church.",
  },
];

/** PLACEHOLDER ministries — structure only, pending confirmation. */
export const ministries = [
  { title: "Children", body: "A safe, joyful space for younger children.", placeholder: true },
  { title: "Youth", body: "Teens and young adults growing in faith together.", placeholder: true },
  { title: "Adults", body: "Study, discipleship and life together.", placeholder: true },
  { title: "Worship", body: "Music, sound and creative arts in our gatherings.", placeholder: true },
  { title: "Community", body: "Practical care and outreach beyond our walls.", placeholder: true },
  { title: "Prayer", body: "Praying together for our church and our city.", placeholder: true },
];

/** PLACEHOLDER sermons — no real sermon data supplied yet. */
export const sermons = [
  { title: "Sermon title to be supplied", series: "Series placeholder", date: "Date to be supplied", format: "Video", placeholder: true },
  { title: "Sermon title to be supplied", series: "Series placeholder", date: "Date to be supplied", format: "Audio", placeholder: true },
  { title: "Sermon title to be supplied", series: "Series placeholder", date: "Date to be supplied", format: "Video", placeholder: true },
  { title: "Sermon title to be supplied", series: "Series placeholder", date: "Date to be supplied", format: "Audio", placeholder: true },
];

/** PLACEHOLDER events — no real dates or names supplied yet. */
export const events = [
  { title: "Event name to be supplied", when: "Date & time to be supplied", where: "Venue to be supplied", placeholder: true },
  { title: "Event name to be supplied", when: "Date & time to be supplied", where: "Venue to be supplied", placeholder: true },
  { title: "Event name to be supplied", when: "Date & time to be supplied", where: "Venue to be supplied", placeholder: true },
];

export const shop = {
  name: "Fenn & Cole",
  short: "Fenn & Cole",
  neighborhood: "Ukrainian Village",
  city: "Chicago",
  address: "927 North California Avenue",
  zip: "Chicago, IL 60622",
  phone: "(312) 555-0194",
  email: "chair@fennandcole.example",
  established: "2017",
  tagline: "A quiet chair on California Avenue.",
};

export const hours = [
  { day: "Monday", short: "Mon", open: null, close: null, label: "Closed" },
  { day: "Tuesday", short: "Tue", open: "10:00", close: "19:00", label: "10:00 – 19:00" },
  { day: "Wednesday", short: "Wed", open: "10:00", close: "19:00", label: "10:00 – 19:00" },
  { day: "Thursday", short: "Thu", open: "10:00", close: "19:00", label: "10:00 – 19:00" },
  { day: "Friday", short: "Fri", open: "10:00", close: "19:00", label: "10:00 – 19:00" },
  { day: "Saturday", short: "Sat", open: "09:00", close: "18:00", label: "9:00 – 18:00" },
  { day: "Sunday", short: "Sun", open: "11:00", close: "16:00", label: "11:00 – 16:00" },
];

export const services = [
  {
    id: "house-cut",
    name: "House Cut",
    duration: "45 min",
    price: 62,
    image: "/images/consult.jpg",
    summary: "Consultation, cut, and finish. Built around how you actually wear your hair.",
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    duration: "50 min",
    price: 72,
    image: "/images/fade.jpg",
    summary: "A clean blend from skin to length, finished with a neck shave.",
  },
  {
    id: "beard",
    name: "Beard Architecture",
    duration: "30 min",
    price: 42,
    image: "/images/beard.jpg",
    summary: "Shape, line, and density. Hot towel if the skin needs it.",
  },
  {
    id: "shave",
    name: "Hot Towel Shave",
    duration: "40 min",
    price: 55,
    image: "/images/lather.jpg",
    summary: "Straight razor, warm lather, and a slow finish. The old ritual, done properly.",
  },
  {
    id: "ritual",
    name: "The Fenn & Cole",
    duration: "90 min",
    price: 135,
    image: "/images/shave-dark.jpg",
    summary: "House cut, beard work, and a hot-towel shave. The full chair.",
  },
  {
    id: "young",
    name: "Young Guest",
    duration: "30 min",
    price: 38,
    image: "/images/finish.jpg",
    summary: "Under twelve. Patient hands, a proper cut, no rush.",
  },
  {
    id: "grey",
    name: "Grey Blend",
    duration: "60 min",
    price: 85,
    image: "/images/cut-floor.jpg",
    summary: "Soft color that sits with the cut, not over it.",
  },
];

export const barbers = [
  {
    id: "alden",
    name: "Alden Fenn",
    role: "Founder",
    focus: "Cuts and straight-razor work",
    note: "Opened the shop in 2017 after eight years on Division Street.",
  },
  {
    id: "priya",
    name: "Priya Cole",
    role: "Founder",
    focus: "Fades, restyles, and grey blending",
    note: "Keeps the floor calm and the books exact.",
  },
  {
    id: "nico",
    name: "Nico Hart",
    role: "Barber",
    focus: "Texture, crops, and beard shape",
    note: "Takes the late chairs on Thursday and Friday.",
  },
  {
    id: "samira",
    name: "Samira Quinn",
    role: "Barber",
    focus: "Classic cuts and young guests",
    note: "Sunday mornings, and anyone who wants a quieter chair.",
  },
];

export const gallery = [
  { src: "/images/room.jpg", alt: "Three chairs along the brick wall at Fenn & Cole", caption: "The floor" },
  { src: "/images/chair.jpg", alt: "A leather barber chair waiting under warm light", caption: "The chair" },
  { src: "/images/shave-dark.jpg", alt: "A barber shaping a beard with shears", caption: "The line" },
  { src: "/images/fade.jpg", alt: "A fade being cut with a razor", caption: "The fade" },
  { src: "/images/floor.jpg", alt: "A barber at work on the shop floor", caption: "The hour" },
  { src: "/images/lather.jpg", alt: "Hot lather brushed onto a beard before a shave", caption: "The shave" },
];

export const navLinks = [
  { href: "#story", label: "The shop" },
  { href: "#services", label: "Services" },
  { href: "#visit", label: "Visit" },
  { href: "#book", label: "Book" },
];

export function hoursForDate(date) {
  const mondayFirstIndex = (date.getDay() + 6) % 7;
  return hours[mondayFirstIndex];
}

export function slotsForDate(dateValue) {
  if (!dateValue) return [];
  const date = new Date(`${dateValue}T12:00:00`);
  const day = hoursForDate(date);
  if (!day.open) return [];

  const slots = [];
  const [openH, openM] = day.open.split(":").map(Number);
  const [closeH, closeM] = day.close.split(":").map(Number);
  let minutes = openH * 60 + openM;
  const end = closeH * 60 + closeM - 30;

  while (minutes <= end) {
    const h = String(Math.floor(minutes / 60)).padStart(2, "0");
    const m = String(minutes % 60).padStart(2, "0");
    slots.push(`${h}:${m}`);
    minutes += 30;
  }
  return slots;
}

export function formatDisplayDate(dateValue) {
  if (!dateValue) return "";
  return new Date(`${dateValue}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function formatDisplayTime(timeValue) {
  if (!timeValue) return "";
  const [h, m] = timeValue.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = ((h + 11) % 12) + 1;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function todayInputValue() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().slice(0, 10);
}

const bookingServices = new Map([
  ["wash", { name: "Wash and Vacuum", minutes: 40, cents: 4500 }],
  ["interior", { name: "Interior Detail", minutes: 185, cents: null }],
  ["exterior", { name: "Exterior Detail", minutes: 180, cents: null }],
  ["full", { name: "Full Detail", minutes: 330, cents: null }],
  ["scratch", { name: "Scratch and Scuff Removal", minutes: 150, cents: null }],
]);

const bookingZone = "America/New_York";
const dateKey = new Intl.DateTimeFormat("en-CA", { timeZone: bookingZone });
const bookingMoney = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function bookingDays() {
  const today = Date.parse(dateKey.format(new Date()) + "T00:00:00Z");
  return Array.from({ length: 5 }, (_, index) => ({
    date: new Date(today + (index + 1) * 86400000).toISOString().slice(0, 10),
    open: [600, 1080],
    busy: [[], [[720, 780]], [[930, 990]], [[600, 660]], []][index],
  }));
}

// Quarter-hour availability adapted from the Kokonut UI Slot Picker (MIT).
function bookingStarts(day, minutes) {
  const starts = [];
  for (let start = day.open[0]; start + minutes <= day.open[1]; start += 15) {
    if (!day.busy.some(([from, to]) => start < to && start + minutes > from)) {
      starts.push(start);
    }
  }
  return starts;
}

function bookingDate(date, options) {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" })
    .format(new Date(date + "T00:00:00Z"));
}

function bookingTime(minutes) {
  const hour = Math.floor(minutes / 60);
  const minute = String(minutes % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
}

function bookingDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return [hours ? `${hours} hr` : "", remainder ? `${remainder} min` : ""].filter(Boolean).join(" ");
}

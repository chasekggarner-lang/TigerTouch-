const query = new URLSearchParams(location.search);
const serviceSelect = document.getElementById("service");
const dayStrip = document.getElementById("booking-days");
const timeGrid = document.getElementById("booking-times");
const summary = document.getElementById("slot-summary");
const continueButton = document.getElementById("continue-booking");
const days = bookingDays();
let selectedDay = days.find((day) => day.date === query.get("date")) ?? days[0];

for (const [id, service] of bookingServices) {
  const price = service.cents === null ? "Price varies" : bookingMoney.format(service.cents / 100);
  serviceSelect.add(new Option(`${service.name} · ${price}`, id));
}
if (bookingServices.has(query.get("service"))) serviceSelect.value = query.get("service");

function slotOption(name, value, label, checked = false) {
  const wrapper = document.createElement("label");
  const input = document.createElement("input");
  const caption = document.createElement("span");
  input.type = "radio";
  input.name = name;
  input.value = value;
  input.checked = checked;
  input.required = true;
  caption.textContent = label;
  wrapper.append(input, caption);
  return wrapper;
}

function renderTimes(preferredStart) {
  const service = bookingServices.get(serviceSelect.value);
  const starts = bookingStarts(selectedDay, service.minutes);
  timeGrid.replaceChildren(...starts.map((start) =>
    slotOption("start", start, bookingTime(start), String(start) === preferredStart)));
  updateSummary();
}

function updateSummary() {
  const service = bookingServices.get(serviceSelect.value);
  const time = timeGrid.querySelector("input:checked");
  continueButton.disabled = !time;
  summary.textContent = time
    ? `${bookingTime(Number(time.value))} – ${bookingTime(Number(time.value) + service.minutes)} · ${bookingDuration(service.minutes)}`
    : timeGrid.children.length ? `Choose a start time · ${bookingDuration(service.minutes)}` : "No times fit this service. Try another day.";
}

dayStrip.append(...days.map((day) => slotOption(
  "date", day.date, bookingDate(day.date, { weekday: "short", month: "short", day: "numeric" }),
  day === selectedDay,
)));

dayStrip.addEventListener("change", (event) => {
  selectedDay = days.find((day) => day.date === event.target.value);
  renderTimes();
});
serviceSelect.addEventListener("change", () => renderTimes());
timeGrid.addEventListener("change", updateSummary);
renderTimes(query.get("start"));

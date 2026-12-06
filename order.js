(() => {
  const query = new URLSearchParams(location.search);
  const service = bookingServices.get(query.get("service"));
  const day = bookingDays().find((entry) => entry.date === query.get("date"));
  const start = Number(query.get("start"));
  const byId = (id) => document.getElementById(id);
  const edit = byId("edit-booking");
  const status = byId("order-status");

  if (!service || !day || !bookingStarts(day, service.minutes).includes(start)) {
    status.textContent = "Choose a service and appointment time to continue.";
    edit.textContent = "Choose an appointment";
    if (service) edit.href += "?service=" + encodeURIComponent(query.get("service"));
    return;
  }

  edit.href = "booking.html?" + new URLSearchParams({
    service: query.get("service"), date: day.date, start,
  });
  const needsQuote = service.cents === null;
  const amount = needsQuote ? "Quote required" : bookingMoney.format(service.cents / 100);
  const appointment = `${bookingDate(day.date, { weekday: "long", month: "short", day: "numeric" })} · ${bookingTime(start)}–${bookingTime(start + service.minutes)} ET`;
  byId("order-service").textContent = service.name;
  byId("order-appointment").textContent = appointment;
  byId("total").textContent = amount;
  byId("demo-card").hidden = needsQuote;
  const review = byId("review");
  const receipt = byId("receipt");
  const pay = byId("pay");
  pay.textContent = needsQuote ? "Simulate quote request" : `Simulate ${amount} payment`;
  pay.disabled = false;
  review.hidden = false;

  pay.addEventListener("click", () => {
    if (pay.disabled) return;
    pay.disabled = true;
    pay.textContent = "Processing…";
    status.textContent = needsQuote ? "Processing demo request." : "Processing simulated payment.";

    window.setTimeout(() => {
      byId("receipt-title").textContent = needsQuote ? "Demo quote request complete" : "Demo order complete";
      byId("receipt-service").textContent = service.name;
      byId("receipt-appointment").textContent = appointment;
      byId("receipt-total").textContent = amount;
      review.hidden = true;
      receipt.hidden = false;
      status.textContent = "";
      byId("receipt-title").focus();

      if (!Element.prototype.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      Array.from(receipt.children).forEach((element, index) => {
        window.BubblyMotion?.animate(element, {
          opacity: [0.55, 1],
          transform: ["translateY(12px)", "translateY(0)"],
        }, { duration: 0.32, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] });
      });
    }, 1000);
  }, { once: true });

  byId("restart").addEventListener("click", () => location.assign("booking.html"));
})();

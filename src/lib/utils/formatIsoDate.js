export default function formatIsoDate(isoString) {
  const date = new Date(isoString);

  return new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour12: false,
    timeZone: "UTC",
  })
    .format(date)
    .replace(",", "");
}

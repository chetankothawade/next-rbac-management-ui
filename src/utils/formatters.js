/** Format digits as a 10-digit US phone string (`XXX-XXX-XXXX`). */
export const formatPhone = (value = "") => {
  const digits = value.replace(/\D/g, "");

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
};

/** Convert a `snake_case` identifier into Title Case words. */
export const formatString = (str = "") => {
  return str
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

/** Format a date-like value as `DD/MM/YYYY`, returning `""` on invalid input. */
export const formatDateDDMMYYYY = (date) => {
  if (!date) return "";
  const d = new Date(date);
  if (isNaN(d)) return "";

  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}/${month}/${year}`;
};

/** Format a timestamp as 12-hour clock (`hh:mm AM/PM`). */
export const formatTime12 = (time) => {
  const d = new Date(time);
  if (isNaN(d)) return "";

  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  return `${String(hours).padStart(2, "0")}:${minutes} ${ampm}`;
};

/** Format a timestamp as `DD/MM/YYYY hh:mm AM/PM`. */
export const formatDateTimeDDMMYYYY_12H = (datetime) => {
  if (!datetime) return "";
  const d = new Date(datetime);
  if (isNaN(d)) return "";

  const date = formatDateDDMMYYYY(d);
  const time = formatTime12(d);

  return `${date} ${time}`;
};

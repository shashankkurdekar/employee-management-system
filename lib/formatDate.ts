const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
});

export default function formatDate(dateValue: string | null | Date) {
  if (!dateValue) return "Date not found";
  const parsedDate = new Date(dateValue);
  return isNaN(parsedDate.getTime())
    ? "Date not found"
    : dateFormatter.format(parsedDate);
}
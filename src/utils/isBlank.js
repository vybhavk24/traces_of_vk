export default function isBlank(v) {
  return !v || ["nil", "n/a", "none", "-"].includes(String(v).trim().toLowerCase());
}
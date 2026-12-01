const base = import.meta.env.BASE_URL || "/";

export function asset(path) {
  if (!path) return "";
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

export function normalizeBasename(value) {
  if (!value || value === "/") return "/";
  return `/${value.replace(/^\/|\/$/g, "")}`;
}

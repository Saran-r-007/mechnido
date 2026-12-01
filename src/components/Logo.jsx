import { asset } from "../utils/asset";

export default function Logo({ variant = "light", className = "", ...props }) {
  const file = variant === "light" ? "images/mechnido-logo-light.png" : "images/mechnido-logo-transparent.png";
  return (
    <img
      src={asset(file)}
      alt="MECHNIDO — Driving the World"
      className={`brand-logo ${className}`.trim()}
      width="1770"
      height="880"
      {...props}
    />
  );
}

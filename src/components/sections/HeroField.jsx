import { useEffect, useRef } from "react";
import heroField from "./heroField.js";

export default function HeroField() {
  const ref = useRef(null);
  useEffect(() => heroField(ref.current), []);
  return <canvas ref={ref} aria-hidden="true" style={{ inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

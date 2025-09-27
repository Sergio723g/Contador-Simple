import "./style.css";
import { useState } from "react";
import { useEffect } from "react";

export function Contenido() {
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setSecs((p) => p + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secs]);

  function reset() {
    setSecs(0);
  }
  return (
    <div className="contenedor">
      <div className="fondo">
        <i class="fa-solid fa-clock"></i>
      </div>
      <span className="fondo">
        {`${Math.trunc(secs / 3600)}`.padStart(2, "0")}:
      </span>
      <span className="fondo">
        {`${Math.trunc((secs % 3600) / 60)}`.padStart(2, "0")}:
      </span>
      <span className="fondo">{`${secs % 60}`.padStart(2, "0")}</span>
    </div>
  );
}

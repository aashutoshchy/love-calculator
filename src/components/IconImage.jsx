import { useState } from "react";

// Shows a small round picture (same size as an emoji). If no picture is set, or it fails to load, shows the emoji instead.
export default function IconImage({ src, fallback }) {
  const [broken, setBroken] = useState(false);
  if (src && !broken) {
    return (
      <img
        src={src}
        alt=""
        draggable={false}
        onError={() => setBroken(true)}
        className="h-10 w-10 shrink-0 rounded-full object-cover"
      />
    );
  }
  return <span aria-hidden>{fallback}</span>;
}

"use client";

import { useEffect } from "react";

/** Brings the funnel column named in ?stage= into view on the board. */
export function ScrollToStage({ stage }: { stage?: string }) {
  useEffect(() => {
    if (!stage) return;
    const column = document.getElementById("stage-" + stage);
    if (column && typeof column.scrollIntoView === "function") {
      column.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }
  }, [stage]);

  return null;
}


import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "@astryxdesign/core/Button";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "@astryxdesign/theme-neutral/theme.css";
import "@astryxdesign/theme-neutral/fonts.css";

function StudyModes() {
  const [mode, setMode] = useState(window.study.view);
  useEffect(() => {
    const updateMode = (event) => setMode(event.detail);
    document.addEventListener("study-view", updateMode);
    return () => document.removeEventListener("study-view", updateMode);
  }, []);
  return (
    <SegmentedControl label="Mode belajar" value={mode} onChange={(value) => window.study.setView(value)}>
      <SegmentedControlItem value="lesson" label="Belajar dari dasar" />
      <SegmentedControlItem value="practice" label="Latihan soal" />
      <SegmentedControlItem value="module-practice" label="Latihan Soal Modul" />
    </SegmentedControl>
  );
}

createRoot(document.getElementById("mode-control")).render(
  <Theme theme={neutralTheme}><StudyModes /></Theme>
);
createRoot(document.getElementById("progress-control")).render(
  <Theme theme={neutralTheme}>
    <Button label="Lihat progres" size="lg" variant="secondary" onClick={window.study.openProgress} />
  </Theme>
);

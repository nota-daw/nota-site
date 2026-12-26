import { useCallback, useState } from "react";
import { ZoomContext, ZoomDialog, type Zoomed } from "./components/Shot";
import { DeviceGallery } from "./features/devices/DeviceGallery";
import { useRelease, type BuildKey } from "./lib/release";
import { ThemeContext, useTheme } from "./lib/theme";
import { AudioTools } from "./sections/AudioTools";
import { Compare } from "./sections/Compare";
import { Contributors } from "./sections/Contributors";
import { Download } from "./sections/Download";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { More } from "./sections/More";
import { Nav } from "./sections/Nav";
import { Support } from "./sections/Support";
import { Thanks } from "./sections/Thanks";
import { WhatsNew } from "./sections/WhatsNew";

export function App() {
  const [theme, setTheme] = useTheme();
  const release = useRelease();
  const [zoomed, setZoomed] = useState<Zoomed | null>(null);
  const [started, setStarted] = useState<BuildKey | null>(null);
  const closeZoom = useCallback(() => setZoomed(null), []);
  const closeThanks = useCallback(() => setStarted(null), []);
  // The link itself starts the download; the dialog only comes with a direct one.
  const onDownload = (key: BuildKey) => { if (release.direct(key)) setStarted(key); };
  return (
    <ThemeContext.Provider value={theme}>
      <ZoomContext.Provider value={setZoomed}>
        <Nav theme={theme} onTheme={setTheme} />
        <Hero release={release} onDownload={onDownload} />
        <WhatsNew />
        <AudioTools />
        <DeviceGallery />
        <More />
        <Compare release={release} />
        <Support />
        <Download release={release} onDownload={onDownload} />
        <Contributors />
        <Footer />
        <ZoomDialog shot={zoomed} onClose={closeZoom} />
        <Thanks build={started} onClose={closeThanks} />
      </ZoomContext.Provider>
    </ThemeContext.Provider>
  );
}

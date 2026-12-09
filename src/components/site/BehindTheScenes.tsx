import { BTS_PROJECTS } from "./data";
import { VideoGallery } from "./VideoGallery";

export function BehindTheScenes() {
  return (
    <section id="bts" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-28 pt-4 sm:px-6">
      <div className="reveal">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">On Set</p>
        <h2 className="font-display mt-2 text-5xl sm:text-7xl">Behind the Scenes</h2>
      </div>
      <div className="reveal mt-8">
        <VideoGallery projects={BTS_PROJECTS} />
      </div>
    </section>
  );
}

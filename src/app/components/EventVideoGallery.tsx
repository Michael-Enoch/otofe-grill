import { motion } from "motion/react";
import { Clock3, Flame, Play } from "lucide-react";
import { EVENT_VIDEOS, type EventVideo } from "../data/eventVideos";
import { handleImageError, imageUrl } from "../lib/images";
import { isSafeUrl } from "../lib/url";

interface VideoActionProps {
  readonly video: EventVideo;
  readonly featured?: boolean;
}

function VideoAction({ video, featured = false }: VideoActionProps) {
  if (!isSafeUrl(video.videoUrl)) {
    const unavailableClasses = featured
      ? "inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 border border-[#C58B42]/35 px-5 py-3 text-[10px] uppercase tracking-[0.14em] text-[#8F8072]"
      : "inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.13em] text-[#8F8072]";
    return <span className={unavailableClasses} aria-disabled="true"><Clock3 size={13} aria-hidden="true" /> Video coming soon</span>;
  }

  const classes = featured
    ? "inline-flex min-h-12 items-center justify-center gap-2 border border-[#D7A45E] px-5 py-3 text-[10px] uppercase tracking-[0.14em] text-[#D7A45E] transition-colors hover:bg-[#C58B42] hover:text-[#12100E]"
    : "text-[10px] uppercase tracking-[0.13em] text-[#D7A45E] hover:text-[#F7EFE4]";

  return (
    <a href={video.videoUrl} target="_blank" rel="noopener noreferrer" className={classes}>
      {featured ? <Play size={14} aria-hidden="true" /> : null} Watch Highlight
    </a>
  );
}

function MediaMark({ available, large = false }: { readonly available: boolean; readonly large?: boolean }) {
  return (
    <span className={`flex items-center justify-center rounded-full border bg-[#12100E]/80 ${available ? "border-[#D7A45E] text-[#D7A45E]" : "border-[#F7EFE4]/30 text-[#F7EFE4]/55"} ${large ? "h-18 w-18 sm:h-22 sm:w-22" : "h-14 w-14"}`} aria-hidden="true">
      {available ? <Play className="ml-1" size={large ? 30 : 22} fill="currentColor" /> : <Clock3 size={large ? 28 : 21} />}
    </span>
  );
}

export function EventVideoGallery({ videos = EVENT_VIDEOS }: { readonly videos?: readonly EventVideo[] }) {
  const featured = videos.find((video) => video.isFeatured) ?? videos[0];
  const highlights = videos.filter((video) => video.id !== featured?.id);

  return (
    <section className="border-y border-[#C58B42]/35 bg-[#12100E] py-18 text-[#F7EFE4] md:py-24" aria-labelledby="grill-moments-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mx-auto mb-4 flex items-center justify-center gap-4 text-[#D7A45E]" aria-hidden="true"><span className="h-px w-16 bg-[#C58B42]/70" /><Flame size={20} /><span className="h-px w-16 bg-[#C58B42]/70" /></div>
          <h2 id="grill-moments-heading" className="text-5xl sm:text-6xl">Grill <span className="text-[#D7A45E]">Moments</span></h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#A79788] sm:text-base">From the grill to the crowd — highlights from private parties, catering setups, grill nights, and behind-the-scenes moments.</p>
        </div>

        {!featured ? (
          <div className="mt-12 border border-[#C58B42]/45 px-6 py-16 text-center">
            <h3 className="text-3xl">More moments are coming</h3>
            <p className="mt-3 text-sm text-[#8F8072]">Event videos will appear here when approved highlights are available.</p>
          </div>
        ) : (
          <>
            <motion.article initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative mt-12 min-h-107.5 overflow-hidden border border-[#C58B42]/75 sm:min-h-125">
              <img src={imageUrl(featured.thumbnail)} alt={featured.thumbnailAlt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" loading="lazy" onError={handleImageError} />
              <div className="absolute inset-0 bg-linear-to-r from-[#12100E]/95 via-[#12100E]/48 to-[#12100E]/20" aria-hidden="true" />
              <div className="absolute inset-0 flex items-center justify-center"><MediaMark available={isSafeUrl(featured.videoUrl)} large /></div>
              <div className="relative flex min-h-107.5 max-w-xl flex-col items-start justify-end p-5 sm:min-h-125 sm:p-10 lg:p-12">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D7A45E]">{featured.category}</p>
                <h3 className="mt-3 max-w-md text-4xl leading-tight sm:text-5xl">{featured.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-[#C7BBAE]">{featured.description}</p>
                <div className="mt-6"><VideoAction video={featured} featured /></div>
              </div>
            </motion.article>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {highlights.map((video, index) => (
                <motion.article key={video.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }} className="group overflow-hidden border border-[#C58B42]/60 bg-[#17130F]">
                  <div className="relative aspect-16/10 overflow-hidden">
                    <img src={imageUrl(video.thumbnail)} alt={video.thumbnailAlt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" onError={handleImageError} />
                    <div className="absolute inset-0 bg-[#12100E]/30" aria-hidden="true" />
                    <div className="absolute inset-0 flex items-center justify-center"><MediaMark available={isSafeUrl(video.videoUrl)} /></div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-[9px] uppercase tracking-[0.17em] text-[#D7A45E]">{video.category}</p>
                    <h3 className="mt-2 text-2xl">{video.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#A79788]">{video.description}</p>
                    <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#C58B42]/30 pt-4">
                      <span className="text-[10px] text-[#786C61]">{video.date}</span>
                      <VideoAction video={video} />
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

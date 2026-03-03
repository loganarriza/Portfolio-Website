import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, X } from "lucide-react";

interface GalleryItem {
  title: string;
  category: string;
  platform: string;
  link: string;
  description: string;
}

const galleryItems: GalleryItem[] = [
  {
    title: "Junji Ito Recreates His Book Covers",
    category: "VIZ Media",
    platform: "Instagram",
    link: "https://www.instagram.com/reel/C-TJirfSWOJ/",
    description: "4.5M impressions, 750K engagements",
  },
  {
    title: "Junji Ito Reacts to Community Memes",
    category: "VIZ Media",
    platform: "Facebook",
    link: "https://www.facebook.com/OfficialVIZMedia/videos/878436684302336/",
    description: "2M impressions, 20.9% engagement rate",
  },
  {
    title: "Junji Ito's Personality",
    category: "VIZ Media",
    platform: "Instagram",
    link: "https://www.instagram.com/reel/DAeMe3BSG-K/",
    description: "Creator personality content engine",
  },
  {
    title: "Junji Ito Pets Cats",
    category: "VIZ Media",
    platform: "Instagram",
    link: "https://www.instagram.com/reel/C__S3xvyHjQ/",
    description: "Softspoken creator juxtaposition",
  },
  {
    title: "Things Junji Ito Is Scared Of",
    category: "VIZ Media",
    platform: "Instagram",
    link: "https://www.instagram.com/reel/CvA7_YnPJX6/",
    description: "Community-driven content moment",
  },
  {
    title: "Junji Ito Draws Modern Horror",
    category: "VIZ Media",
    platform: "Facebook",
    link: "https://facebook.com/281874918551_960354539462312",
    description: "Creator content engine activation",
  },
  {
    title: "BLEACH TYBW Key Visual",
    category: "VIZ Media",
    platform: "Instagram",
    link: "https://www.instagram.com/p/Cg7BtJcMDLr/",
    description: "Franchise launch announcement",
  },
  {
    title: "BLEACH TYBW Part 3 Trailer",
    category: "VIZ Media",
    platform: "YouTube",
    link: "https://www.youtube.com/watch?v=Nq9PkH3UgEo",
    description: "Trailer rollout and hype building",
  },
  {
    title: "Two Zoan GOATs",
    category: "VIZ Media",
    platform: "Twitter",
    link: "https://twitter.com/VIZMedia/status/1540756731357265920",
    description: "Community conversation starter",
  },
  {
    title: "JoJo's Steel Ball Run Announcement",
    category: "VIZ Media",
    platform: "Twitter",
    link: "https://twitter.com/VIZMedia/status/1842248398507844037",
    description: "5.5M impressions, 14.9K retweets",
  },
  {
    title: "What OW Main Says About You",
    category: "NYXL",
    platform: "Instagram",
    link: "https://www.instagram.com/reel/CsSCGGkPhwh/",
    description: "Overwatch community engagement reel",
  },
  {
    title: "Best Tank Debate",
    category: "NYXL",
    platform: "Twitter",
    link: "https://x.com/NYExcelsior/status/1519697402906742785?s=20",
    description: "Community debate conversation starter",
  },
  {
    title: "Offseason in a Nutshell",
    category: "NYXL",
    platform: "Twitter",
    link: "https://x.com/NYExcelsior/status/1498391745071132672?s=20",
    description: "Evergreen esports humor content",
  },
  {
    title: "Zekken Jackass",
    category: "NobleGG",
    platform: "Twitter",
    link: "https://x.com/NobleGG/status/1376610106901585921",
    description: "VALORANT personality introduction",
  },
  {
    title: "Spike Check",
    category: "KarasunoGG",
    platform: "Twitter",
    link: "https://x.com/KarasunoGG/status/1293615735953149952",
    description: "Haikyu!! branded Overwatch content",
  },
  {
    title: "100 Thieves Demon Slayer Edit",
    category: "Personal",
    platform: "Twitter",
    link: "https://x.com/rizajpg/status/1471208447601524739",
    description: "VALORANT x anime crossover edit",
  },
  {
    title: "Gibby Smash Reveal",
    category: "Personal",
    platform: "Twitter",
    link: "https://x.com/rizajpg/status/1415786633350107137",
    description: "Smash Bros.-style trailer for Gibby",
  },
  {
    title: "Riza Moments #2",
    category: "Personal",
    platform: "YouTube",
    link: "https://youtu.be/ME_E9N1KSGs?si=tdoqB-s1pQZpAgov",
    description: "Longform editing showcase",
  },
];

const categories = ["All", "VIZ Media", "NYXL", "NobleGG", "KarasunoGG", "Personal"];

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filtered = activeFilter === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="bg-black min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-4">Gallery</p>
            <h1
              className="text-[clamp(2rem,5vw,4rem)] text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em" }}
            >
              Content Archive
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 text-[12px] uppercase tracking-[0.1em] transition-all border ${
                activeFilter === cat
                  ? "border-white text-white bg-white/10"
                  : "border-white/10 text-white/40 hover:text-white/70 hover:border-white/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-12">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedItem(item)}
                  className="group border border-white/10 hover:border-white/25 transition-all cursor-pointer p-6"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-white/20 uppercase tracking-[0.1em]">
                      {item.platform}
                    </span>
                  </div>
                  <h3
                    className="text-white text-[15px] mb-2 group-hover:text-white/90"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-white/35" style={{ lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111] border border-white/10 max-w-md w-full p-8 relative"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">
                {selectedItem.category} · {selectedItem.platform}
              </span>
              <h3
                className="text-white mt-3 mb-3"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.25rem", fontWeight: 600 }}
              >
                {selectedItem.title}
              </h3>
              <p className="text-[14px] text-white/50 mb-6" style={{ lineHeight: 1.7 }}>
                {selectedItem.description}
              </p>
              <a
                href={selectedItem.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-black text-[12px] uppercase tracking-[0.15em] hover:bg-white/90 transition-colors"
              >
                View Post <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

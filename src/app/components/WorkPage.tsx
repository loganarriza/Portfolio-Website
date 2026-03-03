import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CaseStudy {
  title: string;
  metrics: string;
  description: string;
  link: string;
  image: string;
}

const junjiItoCaseStudies: CaseStudy[] = [
  {
    title: "Junji Ito Recreates His Book Covers",
    metrics: "4,548,756 impressions · 749,925 engagements · 52,942 saves",
    description:
      "Instagram Reel designed for watch-through and viral amplification. Captions built to resonate with community inside jokes.",
    link: "https://www.instagram.com/reel/C-TJirfSWOJ/",
    image: "https://images.unsplash.com/photo-1723209386519-1a5ca4c98ae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGhvcnJvciUyMG1hbmdhJTIwYXJ0d29ya3xlbnwxfHx8fDE3NzI1NjUyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Junji Ito Reacts to Community Memes",
    metrics: "2,058,510 impressions · 430,696 engagements · 20.9% ER",
    description:
      "Facebook post grounded in the existing fan 'basement meme' and creator personality clips.",
    link: "https://www.facebook.com/OfficialVIZMedia/videos/878436684302336/",
    image: "https://images.unsplash.com/photo-1767700629009-c5b5dc7b5947?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMG1hbmdhJTIwZGFyayUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzI1NjUyMTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Junji Ito Soichi SDCC Thank You Reel",
    metrics: "1,203,157 impressions · 201,776 engagements · 14,195 saves",
    description:
      "SDCC activation reel leveraging the juxtaposition of Ito's soft-spoken nature with body horror manga.",
    link: "https://www.instagram.com/reel/CvF1ADvP_J1/",
    image: "https://images.unsplash.com/photo-1611706830355-761c514e66bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGljYWdvJTIwY2l0eSUyMHNreWxpbmUlMjBuaWdodHxlbnwxfHx8fDE3NzI1NjUyMjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

interface LaunchItem {
  project: string;
  performance: string;
  strategy: string;
  link: string;
}

const launchHighlights: LaunchItem[] = [
  {
    project: "JoJo's Bizarre Adventure: Steel Ball Run",
    performance: "5,512,058 impressions · 14,923 retweets",
    strategy:
      "Structured announcement language for clarity and shareability, anticipating quote tweet behavior in the JoJo community.",
    link: "https://facebook.com/281874918551_951333017031131",
  },
  {
    project: "BLEACH: Thousand-Year Blood War",
    performance: "905,040 impressions · 8,397 saves",
    strategy:
      "Balanced nostalgia for legacy fans with clear entry points for new viewers. Copy was high-energy and character-forward.",
    link: "https://www.instagram.com/tv/CiXMEQiKoXO/",
  },
  {
    project: "Zom 100: Bucket List of the Dead",
    performance: "1,490,487 impressions · 26.0% engagement rate",
    strategy:
      "Announcement framing optimized for anticipation and weekly retention, reinforcing viewing cadence.",
    link: "https://facebook.com/281874918551_638696194961483",
  },
  {
    project: "God of High School Fight Scene",
    performance: "4,214,658 impressions · 388,516 engagements",
    strategy:
      "Fan culture collaboration post optimized for shareability and reaction communities.",
    link: "https://facebook.com/281874918551_10160318813413552",
  },
];

interface GamingItem {
  org: string;
  title: string;
  description: string;
  link: string;
}

const gamingContent: GamingItem[] = [
  {
    org: "NYXL",
    title: "What OW Main Says About You",
    description: "Developed a piece to connect with all Overwatch players for the NYXL TikTok/Reels channel.",
    link: "https://www.instagram.com/reel/CsSCGGkPhwh/",
  },
  {
    org: "NYXL",
    title: "Heartbr2ken",
    description: "Created a skit about an imaginary, worst-kind-of-hitscan player. Scripted and voiced by me.",
    link: "https://twitter.com/NYExcelsior/status/1484986013940436993?s=20",
  },
  {
    org: "NYXL",
    title: "OW But Awesome",
    description: "Evergreen content to keep the fanbase fed quality content and remember NY Excelsior is active.",
    link: "https://twitter.com/NYExcelsior/status/149799498402163726?s=20",
  },
  {
    org: "NobleGG",
    title: "Zekken Jackass",
    description: "Videos introducing fans to the personality behind the Phoenix 1 VALORANT roster.",
    link: "https://x.com/NobleGG/status/1376610106901585921",
  },
  {
    org: "NobleGG",
    title: "Gamers Explaining",
    description: "Produced a piece based on a trending meme format to fill the content timeline.",
    link: "https://x.com/noblegg/status/1373371266372096003?s=46",
  },
  {
    org: "KarasunoGG",
    title: "Spike Check",
    description: "Evergreen piece tying into Haikyu!! branding — overperformed despite the niche audience.",
    link: "https://x.com/KarasunoGG/status/1293615735953149952",
  },
];

const creativeProjects = [
  {
    title: "Riza Moments #2",
    description: "Longform editing demonstrating the balance between creative expression and quality unedited footage.",
    link: "https://youtu.be/ME_E9N1KSGs?si=tdoqB-s1pQZpAgov",
  },
  {
    title: "Gibby Smash Reveal",
    description: "Smash Bros.-style trailer for Gibby from iCarly following the Nickelodeon All-Star Brawl announcement.",
    link: "https://x.com/rizajpg/status/1415786633350107137",
  },
  {
    title: "Widow Montage Edit",
    description: "Full start-to-finish montage edit focusing on skill highlights — completed within 2 hours.",
    link: "https://x.com/rizajpg/status/1346269300315734016",
  },
];

export function WorkPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-4">Work — 2018 to Present</p>
            <h1
              className="text-[clamp(2rem,5vw,4rem)] text-white max-w-3xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em" }}
            >
              Community-First Fandom Strategy
            </h1>
          </motion.div>
        </div>
      </section>

      {/* VIZ Media — Junji Ito Case Study */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-2">VIZ Media</p>
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.5rem, 3vw, 2.5rem)", fontWeight: 600 }}
          >
            Junji Ito Community Activation
          </h2>
          <p className="text-white/50 max-w-2xl mb-4" style={{ lineHeight: 1.7 }}>
            Elevate creator presence into a repeatable content engine by leveraging the hilarious juxtaposition
            of Junji Ito's softspoken nature with his harrowing body horror manga. Grounded in the existing fan
            "basement meme" and creator personality clips.
          </p>
          <p className="text-[12px] text-white/30 mb-12">
            Strategy: Community scan → Angle selection → Hook + format → Caption voice + CTA → Post + monitor → Report & iterate
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {junjiItoCaseStudies.map((study, i) => (
              <motion.a
                key={study.title}
                href={study.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group border border-white/10 hover:border-white/30 transition-all duration-300 block"
              >
                <div className="aspect-video overflow-hidden relative">
                  <ImageWithFallback
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-white text-[15px] mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>
                    {study.title}
                  </h3>
                  <p className="text-[12px] text-white/60 mb-2">{study.metrics}</p>
                  <p className="text-[13px] text-white/40" style={{ lineHeight: 1.6 }}>
                    {study.description}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Launch & Announcement Highlights */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-2">VIZ Media</p>
          <h2
            className="text-white mb-12"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.5rem, 3vw, 2.5rem)", fontWeight: 600 }}
          >
            Launch & Announcement Highlights
          </h2>

          <div className="space-y-0">
            {launchHighlights.map((item, i) => (
              <motion.a
                key={item.project}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group grid grid-cols-1 md:grid-cols-[1fr_1.2fr_1.5fr] gap-4 py-6 border-b border-white/5 hover:bg-white/[0.02] transition-colors px-4 -mx-4 items-start"
              >
                <div>
                  <h3 className="text-white text-[15px]" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}>
                    {item.project}
                  </h3>
                </div>
                <div>
                  <p className="text-[13px] text-white/50">{item.performance}</p>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[13px] text-white/35" style={{ lineHeight: 1.6 }}>
                    {item.strategy}
                  </p>
                  <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-white/60 transition-colors shrink-0 mt-1" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Gaming & Esports */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-2">Gaming & Esports</p>
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.5rem, 3vw, 2.5rem)", fontWeight: 600 }}
          >
            Community-Forward Content
          </h2>
          <p className="text-white/50 max-w-2xl mb-12" style={{ lineHeight: 1.7 }}>
            Content designed for competitive gaming audiences, blending humor, identity, and timely platform moments.
            Includes scripting, editing, and voiceover for various esports and personal projects.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gamingContent.map((item, i) => (
              <motion.a
                key={item.title}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group border border-white/10 p-6 hover:border-white/25 transition-all"
              >
                <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">{item.org}</span>
                <h3
                  className="text-white mt-2 mb-2 text-[15px] group-hover:text-white/90"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}
                >
                  {item.title}
                </h3>
                <p className="text-[13px] text-white/35" style={{ lineHeight: 1.6 }}>
                  {item.description}
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-white/20 group-hover:text-white/50 transition-colors">
                  <span className="text-[11px] uppercase tracking-[0.1em]">View</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Projects */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-2">Personal</p>
          <h2
            className="text-white mb-12"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.5rem, 3vw, 2.5rem)", fontWeight: 600 }}
          >
            Creative Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {creativeProjects.map((item, i) => (
              <motion.a
                key={item.title}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group border border-white/10 p-6 hover:border-white/25 transition-all"
              >
                <h3
                  className="text-white mb-2 text-[15px]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}
                >
                  {item.title}
                </h3>
                <p className="text-[13px] text-white/35 mb-4" style={{ lineHeight: 1.6 }}>
                  {item.description}
                </p>
                <div className="flex items-center gap-1.5 text-white/20 group-hover:text-white/50 transition-colors">
                  <span className="text-[11px] uppercase tracking-[0.1em]">Watch</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

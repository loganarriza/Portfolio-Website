import { motion } from "motion/react";
import { Mail, Phone, Linkedin, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const capabilities = [
  "Community-first social strategy (fandom literacy, voice, participation loops)",
  "Copywriting for entertainment brands (hooks, tone, punch, clarity)",
  "Platform-native execution (IG Reels, Twitter/X, Facebook, short-form video)",
  "Reporting and iteration (top-performer analysis, pattern extraction, next tests)",
];

const workflow = [
  { step: "01", label: "Community Scan", desc: "What fans are already saying" },
  { step: "02", label: "Angle Selection", desc: "Why this matters now" },
  { step: "03", label: "Hook + Format", desc: "What earns attention" },
  { step: "04", label: "Caption Voice + CTA", desc: "What earns participation" },
  { step: "05", label: "Post + Monitor", desc: "Real-time engagement tracking" },
  { step: "06", label: "Report & Iterate", desc: "Turn wins into repeatable patterns" },
];

export function ContactPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-4">Get in Touch</p>
            <h1
              className="text-[clamp(2rem,5vw,4rem)] text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em" }}
            >
              Let's Work Together
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <h2
                className="text-white mb-8"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.75rem", fontWeight: 600 }}
              >
                Logan Arrizabalaga
              </h2>

              <div className="space-y-5 mb-12">
                <a
                  href="mailto:loganarriza@gmail.com"
                  className="flex items-center gap-4 text-white/60 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-white/30 uppercase tracking-[0.15em]">Email</p>
                    <p className="text-[15px]">loganarriza@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+16199977377"
                  className="flex items-center gap-4 text-white/60 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-white/30 uppercase tracking-[0.15em]">Phone</p>
                    <p className="text-[15px]">(619) 997-7377</p>
                  </div>
                </a>

                <a
                  href="http://linkedin.com/in/rizajpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-white/60 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-white/30 uppercase tracking-[0.15em]">LinkedIn</p>
                    <p className="text-[15px] flex items-center gap-1.5">
                      linkedin.com/in/rizajpg <ExternalLink className="w-3 h-3" />
                    </p>
                  </div>
                </a>
              </div>

              {/* Chicago image */}
              <div className="relative aspect-[16/9] overflow-hidden border border-white/10">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1611706830355-761c514e66bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGljYWdvJTIwY2l0eSUyMHNreWxpbmUlMjBuaWdodHxlbnwxfHx8fDE3NzI1NjUyMjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Chicago skyline"
                  className="w-full h-full object-cover grayscale opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <p
                  className="absolute bottom-4 left-4 text-[11px] text-white/40 uppercase tracking-[0.2em]"
                >
                  Based in Chicago, IL
                </p>
              </div>
            </motion.div>

            {/* Capabilities & Workflow */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <div className="mb-12">
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-6">Core Capabilities</p>
                <div className="space-y-3">
                  {capabilities.map((cap, i) => (
                    <div key={i} className="flex items-start gap-3 text-white/50">
                      <span className="text-white/20 mt-1 text-[12px]">+</span>
                      <p className="text-[14px]" style={{ lineHeight: 1.6 }}>{cap}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-6">Typical Workflow</p>
                <div className="space-y-0">
                  {workflow.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-6 py-4 border-b border-white/5"
                    >
                      <span className="text-[11px] text-white/20 mt-0.5 shrink-0">{item.step}</span>
                      <div>
                        <p
                          className="text-white text-[14px] mb-0.5"
                          style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}
                        >
                          {item.label}
                        </p>
                        <p className="text-[13px] text-white/35">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

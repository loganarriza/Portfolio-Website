import { Link } from "react-router";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const STATS = [
  { label: "Impressions Generated", value: "20M+" },
  { label: "Engagement Rate (Top)", value: "26%" },
  { label: "Years Experience", value: "7+" },
  { label: "Platforms Managed", value: "5+" },
];

export function HomePage() {
  return (
    <div className="bg-black">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black" />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1767700629009-c5b5dc7b5947?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMG1hbmdhJTIwZGFyayUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzI1NjUyMTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-6">
                Community-First Fandom Strategy
              </p>
              <h1
                className="text-[clamp(2rem,5vw,3.5rem)] text-white mb-6"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                }}
              >
                I'm one of the very few people who won't make your fanbase cringe from cultural illiteracy.
              </h1>
              <p className="text-white/50 max-w-lg mb-8" style={{ lineHeight: 1.7 }}>
                Community-first digital strategist specializing in authentic fan engagement.
                I design content that translates deep fan culture into platform-native moments.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  to="/work"
                  className="inline-block px-8 py-3 bg-white text-black text-[13px] uppercase tracking-[0.15em] hover:bg-white/90 transition-colors"
                >
                  View Work
                </Link>
                <Link
                  to="/contact"
                  className="inline-block px-8 py-3 border border-white/30 text-white text-[13px] uppercase tracking-[0.15em] hover:border-white/60 transition-colors"
                >
                  Contact
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-video rounded-sm overflow-hidden border border-white/10">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1769596722549-eca484cf8ba3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGNvbnRlbnQlMjBjcmVhdGlvbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzI1MDUyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Content creation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[11px] text-white/60 uppercase tracking-[0.15em]">Featured — VIZ Media</p>
                  <p className="text-white text-[14px]">Bleach: Thousand-Year Blood War Campaign</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Big Name Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2
              className="text-[clamp(5rem,15vw,14rem)] text-white select-none"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                lineHeight: 0.9,
                letterSpacing: "-0.05em",
              }}
            >
              Logan<sup className="text-[clamp(1.5rem,4vw,4rem)]" style={{ verticalAlign: "super" }}>TM</sup>
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-white/10">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`py-10 ${i < STATS.length - 1 ? "md:border-r border-white/10" : ""} ${i % 2 === 0 ? "border-r border-white/10 md:border-r" : ""} px-6`}
              >
                <p
                  className="text-[clamp(2rem,4vw,3rem)] text-white mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
                >
                  {stat.value}
                </p>
                <p className="text-[11px] text-white/40 uppercase tracking-[0.15em]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-28">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] max-w-md overflow-hidden"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1761001313134-a2b63f00d4bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0JTIwZGFya3xlbnwxfHx8fDE3NzI1NjUyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Logan"
                className="w-full h-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-[clamp(1.8rem,4vw,3rem)] text-white mb-8"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                }}
              >
                If you are looking for this caliber of content, you know who to call.
              </h2>
              <p className="text-white/50 mb-8 max-w-md" style={{ lineHeight: 1.7 }}>
                My approach is built on community-first fandom strategy, viral fan-centric moments,
                and franchise launch support. Let's create something that resonates.
              </p>
              <Link
                to="/contact"
                className="inline-block px-8 py-3 border-2 border-white text-white text-[13px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300"
              >
                Contact
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Positioning Section */}
      <section className="border-t border-white/10 py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/40 mb-12">
            Three-Part Identity
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "Community-First Strategy",
                desc: "Conversation, participation, and retention. I drive engagement through authentic fan culture literacy.",
              },
              {
                num: "02",
                title: "Viral Fan-Centric Moments",
                desc: "Shareability, meme literacy, and creator-led content that generates millions of impressions.",
              },
              {
                num: "03",
                title: "Franchise Launch Support",
                desc: "Tentpole announcements, rollout cadence, and tone alignment for maximum impact.",
              },
            ].map((item) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border border-white/10 p-8 hover:border-white/30 transition-colors"
              >
                <span className="text-[11px] text-white/30 uppercase tracking-[0.2em]">{item.num}</span>
                <h3
                  className="text-white mt-4 mb-3"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.25rem", fontWeight: 600 }}
                >
                  {item.title}
                </h3>
                <p className="text-white/40 text-[14px]" style={{ lineHeight: 1.7 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

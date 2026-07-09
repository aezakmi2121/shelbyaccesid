import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import iconSecure from "@/assets/icon-secure.png";
import iconFlash from "@/assets/icon-flash.png";
import iconUptime from "@/assets/icon-uptime.png";

const highlights = [
  { icon: iconSecure, title: "Secure & Compliant", desc: "Enterprise security and global compliance keep your data safe always." },
  { icon: iconFlash, title: "Online Support", desc: "24/7 expert support ensuring your website runs smoothly worldwide." },
  { icon: iconUptime, title: "Guaranteed Uptime", desc: "Launch instantly with fast, reliable, and effortless web hosting." },
];

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 text-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="text-xs text-primary font-mono">still in development stage</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto"
        >
          BUILD, HOST & LAUNCH{" "}
          <span className="text-gradient">DECENTRALIZED</span>{" "}
          SITES
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-10"
        >
          Build and publish your site online, connect your Aptos Name Service (ANS) or top-level domain,
          and deploy instantly to Shelby — the censorship-resistant network built for
          creators, DAOs, and developers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button size="lg" className="rounded-full px-8 gap-2 glow-border">
            Get Started <ArrowRight size={16} />
          </Button>
          <Button variant="outline" size="lg" className="rounded-full px-8 gap-2">
            <Download size={16} /> Download
          </Button>
        </motion.div>
      </div>

      {/* Highlight cards */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="container relative z-10 pb-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {highlights.map((item) => (
            <div key={item.title} className="glass-card rounded-xl p-6 text-center hover:border-primary/30 transition-colors">
              <img src={item.icon} alt={item.title} className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

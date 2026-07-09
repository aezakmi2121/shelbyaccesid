import { motion } from "framer-motion";
import { Laugh, BookOpen, Newspaper, PenTool, Landmark } from "lucide-react";

const useCases = [
  { icon: Laugh, title: "Meme Creators", desc: "Create meme pages that can't be banned or taken down. Go live fast and stay online forever." },
  { icon: BookOpen, title: "Researchers & Academics", desc: "Distribute whitepapers, findings, and data without the red tape. Preserve your work on decentralized infrastructure." },
  { icon: Newspaper, title: "Independent Journalists", desc: "Publish stories, reports, or leaks without fear of takedowns. Host on censorship-resistant infrastructure." },
  { icon: PenTool, title: "Hobby Writers & Bloggers", desc: "Write what you want, how you want. Create personal blogs free from platform rules or algorithm shifts." },
  { icon: Landmark, title: "DAOs & Token Projects", desc: "Launch landing pages for tokens, DAOs, or governance hubs — all without centralized hosting or registrar lock-in." },
];

const UseCaseSection = () => {
  return (
    <section id="usecase" className="relative py-24">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-widest">Use Case</span>
          <h2 className="font-heading font-bold text-3xl md:text-5xl mt-4 mb-4">
            shelbyaccesid gives you <span className="text-gradient">freedom</span>, speed, and full control.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {useCases.map((uc, i) => (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 hover:border-primary/30 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <uc.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{uc.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{uc.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCaseSection;

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpg";

const CtaFooter = () => {
  return (
    <>
      <section className="relative py-24">
        <div className="container px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-heading font-bold text-2xl md:text-4xl leading-tight mb-6">
              shelbyaccesid gives you all the tools to build, own, and publish your{" "}
              <span className="text-gradient">Web3 presence</span> — no extra platforms, no middlemen, no compromises.
            </h2>
            <Button size="lg" className="rounded-full px-8 gap-2 glow-border">
              Get Started <ArrowRight size={16} />
            </Button>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border/30 py-8">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="shelbyaccesid" className="w-6 h-6 rounded object-cover" />
              <span className="font-heading font-semibold text-sm text-foreground">shelbyaccesid</span>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              This app is currently in its <span className="text-primary">Proof of Concept (POC)</span> stage.
              Things might break or change without notice.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default CtaFooter;

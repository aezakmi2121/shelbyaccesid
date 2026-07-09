import { motion } from "framer-motion";
import featureBuilder from "@/assets/feature-builder.jpg";
import featureWallet from "@/assets/feature-wallet.png";
import featureDeploy from "@/assets/feature-deploy.jpg";
import featurePlugins from "@/assets/feature-plugins.jpg";
import featureAi from "@/assets/feature-ai.jpg";

const features = [
  {
    title: "Local-First Site Builder",
    desc: "Build websites directly on your device with no internet connection or account needed. Use a visual editor or code by hand — it's flexible, fast, and yours.",
    image: featureBuilder,
  },
  {
    title: "Wallet-Owned Domains",
    desc: "Claim your own .apt domain effortlessly with your wallet. Forget about registrars, KYC hassles, and renewal worries — enjoy true ownership on-chain with Aptos Name Service (ANS).",
    image: featureWallet,
  },
  {
    title: "Decentralized Deployment",
    desc: "Publish to Shelby, a censorship-resistant, decentralized storage network. No AWS or Vercel — your content lives across global nodes and can't be taken down.",
    image: featureDeploy,
  },
  {
    title: "Modular Plugin System",
    desc: "Extend your site with plugins, smart contracts, and UI components. Access a growing marketplace of tools tailored for all kind of creators.",
    image: featurePlugins,
  },
  {
    title: "AI-Powered Tools",
    desc: "Effortlessly create stunning websites, craft engaging content, and design unique visuals using our integrated AI tools. Accelerate your launch while maintaining your vision.",
    image: featureAi,
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="relative py-24 section-gradient">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-widest">Features</span>
          <h2 className="font-heading font-bold text-3xl md:text-5xl mt-4 mb-4">
            The future, Enhanced by <span className="text-gradient">AI</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to build, deploy, and own your Web3 presence.
          </p>
        </motion.div>

        <div className="space-y-12 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card rounded-2xl overflow-hidden grid md:grid-cols-2 gap-0 ${i % 2 === 1 ? "md:direction-rtl" : ""
                }`}
            >
              <div className={`p-8 md:p-10 flex flex-col justify-center ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <h3 className="font-heading font-semibold text-xl md:text-2xl text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
              <div className={`relative h-56 md:h-auto ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-card/80 via-transparent to-transparent md:hidden" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is shelbyaccesid?",
    a: "shelbyaccesid is a decentralized website builder that lets you build your frontend locally, connect a wallet-owned Aptos Name Service (ANS) domain, and deploy censorship-resistant content to the Shelby storage network. It's like WordPress — but for Web3.",
  },
  {
    q: "Do I need to know how to code?",
    a: "No! shelbyaccesid includes a visual editor that lets you design your site without writing a single line of code. Power users can also drop into code mode for full control.",
  },
  {
    q: "What kind of sites can I build with shelbyaccesid?",
    a: "You can build landing pages, blogs, portfolios, DAO frontends, token pages, documentation sites, and more. If it's a static or semi-static website, shelbyaccesid can handle it.",
  },
  {
    q: "What is Aptos Name Service (ANS)?",
    a: "Aptos Name Service introduces human-readable .apt domains, simplifying user identity across wallets and decentralized applications.",
  },
  {
    q: "Is there a cost to use shelbyaccesid?",
    a: "shelbyaccesid itself is free to use. You'll only pay for on-chain transactions when deploying to Shelby or registering an Aptos Name Service (ANS) domain.",
  },
  {
    q: "What is Shelby?",
    a: "Shelby provides a decentralized hot-storage layer for the Aptos ecosystem, enabling Web3 applications to serve data in real time while maintaining decentralization and economic incentives for storage nodes.",
  },
  {
    q: "How is this different from using Netlify, Vercel, or AWS?",
    a: "Unlike traditional hosting, shelbyaccesid deploys to decentralized infrastructure. Your site can't be taken down by a single company, and your domain is owned by your wallet — not a registrar.",
  },
];

const FaqSection = () => {
  return (
    <section id="faq" className="relative py-24 section-gradient">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl uppercase tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground mt-3">
            Everything you need to know about the product and billing.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass-card rounded-xl px-6 border border-border/50"
              >
                <AccordionTrigger className="text-left font-heading font-medium text-foreground hover:no-underline text-sm md:text-base">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FaqSection;

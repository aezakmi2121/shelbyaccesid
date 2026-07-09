import { useState } from "react";
import logo from "@/assets/logo.jpg";
import { motion } from "framer-motion";
import { Menu, X, Wallet, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/hooks/use-wallet";
import { toast } from "sonner";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Use Case", href: "#usecase" },
  { label: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { connect, disconnect, isConnected, isConnecting, shortenedAddress, error } = useWallet();

  const handleConnect = async () => {
    await connect();
    if (error) {
      toast.error(error);
    }
  };

  const handleDisconnect = () => {
    disconnect();
    toast.success("Wallet disconnected");
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/30"
    >
      <div className="container flex items-center justify-between h-16">
        <a href="#home" className="flex items-center gap-2">
          <img src={logo} alt="shelbyaccesid" className="w-8 h-8 rounded-lg object-cover" />
          <span className="font-heading font-semibold text-lg text-foreground">ShellbyAccesId</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          {isConnected ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                {shortenedAddress}
              </span>
              <Button size="sm" variant="ghost" className="rounded-full px-3" onClick={handleDisconnect}>
                <LogOut size={16} />
              </Button>
            </div>
          ) : (
            <Button size="sm" className="rounded-full px-6 gap-2" onClick={handleConnect} disabled={isConnecting}>
              <Wallet size={14} />
              {isConnecting ? "Connecting..." : "Connect Wallet"}
            </Button>
          )}
        </div>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden glass-card border-t border-border/30 pb-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-6 py-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="px-6 pt-2">
            {isConnected ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-primary bg-primary/10 px-3 py-1.5 rounded-full flex-1 text-center">
                  {shortenedAddress}
                </span>
                <Button size="sm" variant="ghost" className="rounded-full px-3" onClick={handleDisconnect}>
                  <LogOut size={16} />
                </Button>
              </div>
            ) : (
              <Button size="sm" className="w-full rounded-full gap-2" onClick={handleConnect} disabled={isConnecting}>
                <Wallet size={14} />
                {isConnecting ? "Connecting..." : "Connect Wallet"}
              </Button>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;

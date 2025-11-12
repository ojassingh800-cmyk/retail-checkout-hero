import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Scan, Zap, Shield, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-primary opacity-90" />
      
      {/* Animated circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-screen text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Logo/Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full neon-glow"
          >
            <Sparkles className="h-5 w-5 text-accent" />
            <span className="text-sm font-semibold text-foreground">Lovable Smart Checkout</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold text-white leading-tight"
          >
            Touchless Smart Checkout
            <br />
            <span className="text-gradient">Powered by IoT</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto"
          >
            Experience the future of retail with RFID scanning, real-time updates, and seamless payments
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8"
          >
            <Button
              size="lg"
              className="gradient-accent text-white px-8 py-6 text-lg rounded-2xl neon-glow hover:scale-105 transition-transform"
              onClick={() => navigate("/checkout")}
            >
              <Scan className="mr-2 h-5 w-5" />
              Start Scanning
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="glass text-white border-white/30 px-8 py-6 text-lg rounded-2xl hover:bg-white/10"
              onClick={() => navigate("/admin")}
            >
              Admin Dashboard
            </Button>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
          >
            {[
              { icon: Zap, title: "Real-time Sync", desc: "Instant cart updates via Cloud" },
              { icon: Shield, title: "Secure Payments", desc: "UPI & Cashfree integration" },
              { icon: Scan, title: "RFID Scanning", desc: "Touchless product detection" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.1 }}
                className="glass p-6 rounded-2xl hover:scale-105 transition-transform"
              >
                <feature.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-white/80">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

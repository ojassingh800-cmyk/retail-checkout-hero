import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Download, Home } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { jsPDF } from "jspdf";

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart = [], total = 0 } = location.state || {};
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const downloadReceipt = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("Lovable Smart Checkout", 105, 20, { align: "center" });
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Payment Receipt", 105, 30, { align: "center" });
    doc.text(`Date: ${new Date().toLocaleString()}`, 105, 38, { align: "center" });
    
    // Line
    doc.setLineWidth(0.5);
    doc.line(20, 45, 190, 45);
    
    // Items
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Items", 20, 55);
    
    let yPos = 65;
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    
    cart.forEach((item: any) => {
      doc.text(item.name, 20, yPos);
      doc.text(`${item.quantity} x ₹${item.price}`, 140, yPos);
      doc.text(`₹${(item.quantity * item.price).toFixed(2)}`, 170, yPos, { align: "right" });
      yPos += 8;
    });
    
    // Total
    doc.setLineWidth(0.5);
    doc.line(20, yPos + 5, 190, yPos + 5);
    
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Total Amount:", 20, yPos + 15);
    doc.text(`₹${total.toFixed(2)}`, 170, yPos + 15, { align: "right" });
    
    // Footer
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text("Thank you for shopping with Lovable!", 105, yPos + 30, { align: "center" });
    
    doc.save(`receipt_${Date.now()}.pdf`);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center p-4">
      {showConfetti && <Confetti recycle={false} numberOfPieces={500} />}
      
      {/* Background effects */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-blue-400/10 dark:bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-cyan-400/10 dark:bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-2xl w-full"
      >
        <Card className="glass-strong p-8 md:p-12 shadow-large">
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="flex justify-center mb-6"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-success/20 rounded-full animate-ping" />
              <div className="relative bg-gradient-accent p-6 rounded-full shadow-large">
                <CheckCircle2 className="h-20 w-20 text-white" />
              </div>
            </div>
          </motion.div>

          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-display font-bold text-foreground mb-3">Payment Successful!</h1>
            <p className="text-muted-foreground text-lg">Thank you for shopping with us</p>
          </motion.div>

          {/* Amount */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-secondary/50 rounded-2xl p-6 mb-8 shadow-soft"
          >
            <p className="text-muted-foreground text-sm text-center mb-2">Amount Paid</p>
            <p className="text-5xl font-display font-bold text-success text-center">₹{total.toFixed(2)}</p>
          </motion.div>

          {/* Items List */}
          {cart.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mb-8"
            >
              <h3 className="text-foreground font-semibold mb-4">Items Purchased</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {cart.map((item: any, index: number) => (
                  <div key={index} className="flex justify-between text-muted-foreground text-sm">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="font-medium text-foreground">₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              onClick={downloadReceipt}
              className="flex-1 gradient-accent text-white rounded-xl py-6 shadow-medium hover:shadow-large transition-all"
              size="lg"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Receipt
            </Button>
            <Button
              onClick={() => navigate("/checkout")}
              variant="outline"
              className="flex-1 glass-strong rounded-xl py-6 hover:bg-secondary transition-all"
              size="lg"
            >
              <Home className="mr-2 h-5 w-5" />
              New Checkout
            </Button>
          </motion.div>

          <p className="text-center text-muted-foreground text-xs mt-6">
            Receipt ID: {Date.now()} | {new Date().toLocaleString()}
          </p>
        </Card>
      </motion.div>
    </div>
  );
}

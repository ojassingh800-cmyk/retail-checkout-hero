import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Scan, Trash2, Plus, Minus, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import PaymentDialog from "@/components/PaymentDialog";
import CountUp from "react-countup";
import { useNavigate } from "react-router-dom";

interface Product {
  barcode: string;
  name: string;
  price: number;
}

interface CartItem extends Product {
  quantity: number;
}

const PRODUCTS: Product[] = [
  // Sample products
  { barcode: "1", name: "Amul Milk (1L)", price: 62 },
  { barcode: "2", name: "Britannia Bread", price: 40 },
  { barcode: "3", name: "Parle-G Biscuits", price: 20 },
  { barcode: "4", name: "Maggi Noodles", price: 12 },
  { barcode: "5", name: "Tata Tea (250g)", price: 145 },
];

export default function Checkout() {
  const navigate = useNavigate();
  const [barcode, setBarcode] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showPayment, setShowPayment] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleScan = () => {
    if (!barcode.trim()) {
      toast.error("Please enter a barcode");
      return;
    }

    const product = PRODUCTS.find(p => p.barcode === barcode.trim());
    
    if (!product) {
      toast.error("Product not found!");
      setBarcode("");
      return;
    }

    const existingItem = cart.find(item => item.barcode === barcode);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.barcode === barcode
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
      toast.success(`${product.name} quantity increased!`);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      toast.success(`${product.name} added to cart!`);
    }
    
    // Voice feedback
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(`Item added. ${product.name}. Rupees ${product.price}`);
      speechSynthesis.speak(utterance);
    }
    
    setBarcode("");
  };

  const updateQuantity = (barcode: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.barcode === barcode) {
        const newQuantity = Math.max(0, item.quantity + delta);
        if (newQuantity === 0) {
          toast.info(`${item.name} removed from cart`);
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (barcode: string) => {
    const item = cart.find(i => i.barcode === barcode);
    setCart(cart.filter(item => item.barcode !== barcode));
    if (item) {
      toast.info(`${item.name} removed from cart`);
    }
  };

  const clearCart = () => {
    setCart([]);
    toast.info("Cart cleared");
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    navigate("/payment-success", { state: { cart, total } });
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Background effects */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-blue-400/10 dark:bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-cyan-400/10 dark:bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            className="hover:bg-secondary"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-display font-bold text-foreground text-center"
          >
            CartX Checkout
          </motion.h1>
          <div className="w-20" /> {/* Spacer */}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Scanning & Cart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Scanner */}
            <Card className="glass-strong p-6 shadow-medium">
              <h2 className="text-xl font-display font-semibold text-foreground mb-4 flex items-center">
                <Scan className="mr-2 h-5 w-5 text-primary" />
                Scan Product
              </h2>
              <div className="flex gap-3">
                <Input
                  type="text"
                  placeholder="Enter barcode or scan RFID..."
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleScan()}
                  className="glass"
                />
                <Button onClick={handleScan} className="gradient-primary text-white shadow-medium hover:shadow-large transition-all">
                  <Scan className="h-4 w-4" />
                </Button>
              </div>
            </Card>

            {/* Cart Items */}
            <Card className="glass-strong p-6 max-h-[500px] overflow-y-auto shadow-medium">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-display font-semibold text-foreground flex items-center">
                  <ShoppingCart className="mr-2 h-5 w-5 text-primary" />
                  Cart ({cart.length})
                </h2>
                {cart.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearCart}
                    className="hover:bg-secondary"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear
                  </Button>
                )}
              </div>

              <AnimatePresence>
                {cart.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">Cart is empty. Start scanning!</p>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <motion.div
                        key={item.barcode}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="glass p-4 rounded-xl"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{item.name}</p>
                            <p className="text-sm text-muted-foreground">₹{item.price} each</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => updateQuantity(item.barcode, -1)}
                              className="h-8 w-8 p-0 hover:bg-secondary"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Badge className="bg-primary text-primary-foreground px-3">{item.quantity}</Badge>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => updateQuantity(item.barcode, 1)}
                              className="h-8 w-8 p-0 hover:bg-secondary"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                            <p className="text-foreground font-bold w-20 text-right">
                              ₹{(item.price * item.quantity).toFixed(2)}
                            </p>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeItem(item.barcode)}
                              className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>

          {/* Right: Total & Payment */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <Card className="glass-strong p-8 sticky top-8 shadow-large">
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">Order Summary</h2>
              
              <Separator className="my-6" />
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-medium text-foreground">₹<CountUp end={total} duration={0.5} decimals={2} /></span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (0%)</span>
                  <span className="font-medium text-foreground">₹0.00</span>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex justify-between items-center mb-8">
                <span className="text-2xl font-display font-bold text-foreground">Total</span>
                <span className="text-4xl font-display font-bold text-primary">
                  ₹<CountUp end={total} duration={0.5} decimals={2} />
                </span>
              </div>

              <Button
                className="w-full gradient-primary text-white py-6 text-lg rounded-2xl shadow-large hover:shadow-xl transition-all"
                size="lg"
                disabled={cart.length === 0}
                onClick={() => setShowPayment(true)}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Proceed to Payment
              </Button>

              <p className="text-center text-muted-foreground text-sm mt-4">
                Secure checkout powered by Cashfree
              </p>
            </Card>
          </motion.div>
        </div>
      </div>

      <PaymentDialog
        open={showPayment}
        onOpenChange={setShowPayment}
        totalAmount={total}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}

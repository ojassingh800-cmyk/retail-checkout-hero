import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, ShoppingBag, DollarSign, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function Admin() {
  const navigate = useNavigate();

  // Mock data
  const salesData = [
    { name: "Mon", sales: 4500 },
    { name: "Tue", sales: 5200 },
    { name: "Wed", sales: 4800 },
    { name: "Thu", sales: 6100 },
    { name: "Fri", sales: 7200 },
    { name: "Sat", sales: 8500 },
    { name: "Sun", sales: 7800 },
  ];

  const topProducts = [
    { name: "Milk", value: 35, color: "hsl(268, 83%, 58%)" },
    { name: "Bread", value: 25, color: "hsl(330, 100%, 50%)" },
    { name: "Biscuits", value: 20, color: "hsl(252, 100%, 44%)" },
    { name: "Tea", value: 12, color: "hsl(142, 71%, 45%)" },
    { name: "Others", value: 8, color: "hsl(240, 5%, 64.9%)" },
  ];

  const stats = [
    { title: "Total Sales", value: "₹43,200", icon: DollarSign, change: "+12.5%", color: "text-success" },
    { title: "Transactions", value: "342", icon: ShoppingBag, change: "+8.2%", color: "text-primary" },
    { title: "Avg. Basket", value: "₹126", icon: TrendingUp, change: "+3.1%", color: "text-accent" },
    { title: "Customers", value: "287", icon: Users, change: "+15.3%", color: "text-warning" },
  ];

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
            className="text-3xl font-display font-bold text-foreground"
          >
            Admin Dashboard
          </motion.h1>
          <div className="w-20" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-strong p-6 hover:scale-105 hover:shadow-medium transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-soft">
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className={`text-sm font-semibold ${stat.color}`}>{stat.change}</span>
                </div>
                <h3 className="text-muted-foreground text-sm mb-1">{stat.title}</h3>
                <p className="text-3xl font-display font-bold text-foreground">{stat.value}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Sales Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="glass-strong p-6 shadow-medium">
              <h2 className="text-xl font-display font-bold text-foreground mb-6">Weekly Sales</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.6)" />
                  <YAxis stroke="rgba(255,255,255,0.6)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(37, 25, 74, 0.9)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "12px",
                      color: "white",
                    }}
                  />
                  <Bar dataKey="sales" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(268, 83%, 58%)" />
                      <stop offset="100%" stopColor="hsl(330, 100%, 50%)" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* Top Products Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="glass-strong p-6 shadow-medium">
              <h2 className="text-xl font-display font-bold text-foreground mb-6">Top Products</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={topProducts}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {topProducts.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(37, 25, 74, 0.9)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "12px",
                      color: "white",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ backgroundColor: product.color }} />
                      <span className="text-muted-foreground">{product.name}</span>
                    </div>
                    <span className="text-foreground font-semibold">{product.value}%</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Export Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex justify-center"
        >
          <Button className="gradient-primary text-white px-8 py-6 rounded-2xl shadow-large hover:shadow-xl transition-all">
            Export Sales Report
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

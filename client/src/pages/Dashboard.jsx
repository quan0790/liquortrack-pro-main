import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { DollarSign, Package, TrendingUp, AlertTriangle, ShoppingCart, Percent } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion, AnimatePresence } from "framer-motion";

// StatCard Component with animation
const StatCard = ({ title, value, icon: Icon, trend, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="rounded-lg border bg-white shadow p-4 flex flex-col justify-between"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
      <Icon className="h-8 w-8 text-blue-500" />
    </div>
    {trend && (
      <p className={`mt-2 text-sm font-medium ${trend.isPositive ? "text-green-500" : "text-red-500"}`}>
        {trend.isPositive ? "▲" : "▼"} {trend.value}
      </p>
    )}
    {subtitle && <p className="mt-1 text-xs text-gray-400">{subtitle}</p>}
  </motion.div>
);

export default function Dashboard() {
  const [stats, setStats] = useState({
    todaySales: 0,
    monthSales: 0,
    totalProducts: 0,
    todayTransactions: 0,
    profitMargin: 0,
    lowStockItems: 0,
    todaySalesTrend: 0,
    monthSalesTrend: 0,
    profitMarginTrend: 0,
  });
  const [weeklySales, setWeeklySales] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.on("dashboardUpdate", (data) => {
      setStats(data.stats);
      setWeeklySales(data.weeklySales);
      setTopProducts(data.topProducts);
      setLowStock(data.lowStock);
    });

    return () => socket.disconnect();
  }, []);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Welcome back! Here's your store overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Today's Sales"
          value={`KSh ${stats.todaySales.toLocaleString()}`}
          icon={DollarSign}
          trend={{ value: `${stats.todaySalesTrend}%`, isPositive: stats.todaySalesTrend >= 0 }}
        />
        <StatCard
          title="Monthly Sales"
          value={`KSh ${stats.monthSales.toLocaleString()}`}
          icon={TrendingUp}
          trend={{ value: `${stats.monthSalesTrend}%`, isPositive: stats.monthSalesTrend >= 0 }}
        />
        <StatCard
          title="Total Products"
          value={stats.totalProducts}
          icon={Package}
          subtitle={`${stats.lowStockItems} low stock`}
        />
        <StatCard
          title="Today's Transactions"
          value={stats.todayTransactions}
          icon={ShoppingCart}
        />
        <StatCard
          title="Profit Margin"
          value={`${stats.profitMargin}%`}
          icon={Percent}
          trend={{ value: `${stats.profitMarginTrend}%`, isPositive: stats.profitMarginTrend >= 0 }}
        />
        <StatCard
          title="Low Stock Alerts"
          value={stats.lowStockItems}
          icon={AlertTriangle}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Weekly Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="day" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip contentStyle={{ backgroundColor: "white", borderRadius: "8px" }} />
                <AnimatePresence>
                  <Bar dataKey="sales" fill="#3B82F6" radius={[8, 8, 0, 0]} isAnimationActive />
                </AnimatePresence>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topProducts.slice(0, 5).map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-between items-center p-3 border rounded-lg bg-white"
                >
                  <div>
                    <p className="font-medium text-gray-900">{p.name}</p>
                    <p className="text-xs text-gray-500">{p.sales} units sold</p>
                  </div>
                  <p className="font-semibold text-gray-900">KSh {p.revenue.toLocaleString()}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
            Low Stock Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {lowStock.length === 0 ? (
              <p className="text-sm text-gray-500">No low stock items</p>
            ) : (
              lowStock.map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-between items-center p-3 border rounded-lg bg-white"
                >
                  <div>
                    <p className="font-medium text-gray-900">{p.name}</p>
                    <p className="text-xs text-gray-500">{p.category} • {p.bottleSize}</p>
                  </div>
                  <p className="font-bold text-yellow-500">{p.quantity} left</p>
                </motion.div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

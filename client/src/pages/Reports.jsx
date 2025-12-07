import { useEffect, useState } from "react";
import { Download, TrendingUp, Package, Users, DollarSign } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { io } from "socket.io-client";

export default function Reports() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  // Fetch initial data
  useEffect(() => {
    fetch("/api/products").then(res => res.json()).then(data => setProducts(data.products || []));
    fetch("/api/sales").then(res => res.json()).then(data => setSales(data.sales || []));
    fetch("/api/suppliers").then(res => res.json()).then(data => setSuppliers(data.suppliers || []));

    // WebSocket for live updates
    const socket = io("http://localhost:5000");
    socket.on("inventoryUpdate", ({ products: updatedProducts, stats }) => {
      setProducts(updatedProducts);
    });
    socket.on("saleCreated", ({ sale }) => {
      setSales(prev => [...prev, sale]);
    });

    return () => socket.disconnect();
  }, []);

  // Calculations
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalCost = products.reduce((sum, p) => sum + p.buyingPrice * p.quantity, 0);
  const totalProfit = totalRevenue - totalCost;
  const profitMargin = totalRevenue ? ((totalProfit / totalRevenue) * 100).toFixed(1) : 0;

  const topSellingProducts = products
    .map(p => {
      const soldUnits = sales.reduce((sum, s) => {
        const item = s.items.find(i => i.productId === p.id);
        return sum + (item ? item.quantity : 0);
      }, 0);
      return { ...p, soldUnits, revenue: soldUnits * p.sellingPrice };
    })
    .sort((a, b) => b.soldUnits - a.soldUnits)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
           <p className="text-white-500">Live business insights</p>
        </div>
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Export PDF
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="p-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">Total Revenue</span>
            </div>
            <p className="text-3xl font-bold text-foreground">KSh {totalRevenue.toLocaleString()}</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">Net Profit</span>
            </div>
            <p className="text-3xl font-bold text-foreground">KSh {totalProfit.toLocaleString()}</p>
            <Badge variant="default">{profitMargin}% margin</Badge>
          </div>
        </Card>

        <Card className="p-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Package className="h-4 w-4" />
              <span className="text-sm">Inventory Value</span>
            </div>
            <p className="text-3xl font-bold text-foreground">KSh {totalCost.toLocaleString()}</p>
            <Badge variant="outline">{products.length} items</Badge>
          </div>
        </Card>

        <Card className="p-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span className="text-sm">Active Suppliers</span>
            </div>
            <p className="text-3xl font-bold text-foreground">{suppliers.length}</p>
          </div>
        </Card>
      </div>

      {/* Reports */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Selling Products */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Top Selling Products</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topSellingProducts.map((p, i) => (
                <div key={p.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 font-bold text-primary">{i + 1}</div>
                    <div>
                      <p className="font-medium text-foreground">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{p.soldUnits} units</p>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-foreground">KSh {p.revenue.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stock Status */}
        <Card>
          <CardHeader>
            <CardTitle>Stock Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: "In Stock", count: products.filter(p => p.quantity >= 20).length, color: "bg-success" },
                { label: "Low Stock", count: products.filter(p => p.quantity < 20 && p.quantity >= 10).length, color: "bg-warning" },
                { label: "Critical", count: products.filter(p => p.quantity < 10 && p.quantity > 0).length, color: "bg-destructive" },
                { label: "Out of Stock", count: products.filter(p => p.quantity === 0).length, color: "bg-muted-foreground" }
              ].map(s => (
                <div key={s.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${s.color}`}></div>
                    <span className="text-sm font-medium text-foreground">{s.label}</span>
                  </div>
                  <Badge variant="outline">{s.count} items</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { FileText, Calendar, DollarSign } from "lucide-react";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { io } from "socket.io-client";

export default function Sales() {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);

  // Fetch live products & connect to WebSocket
  useEffect(() => {
    const socket = io("http://localhost:5000");

    // Fetch products once
    fetch("/api/products")
      .then(res => res.json())
      .then(data => setProducts(data.products));

    // Fetch sales once
    fetch("/api/sales")
      .then(res => res.json())
      .then(data => setSales(data.sales));

    // Listen for real-time updates
    socket.on("salesUpdate", ({ sales }) => setSales(sales));
    socket.on("inventoryUpdate", ({ products }) => setProducts(products));

    return () => socket.disconnect();
  }, []);

  const getProductName = (productId) => {
    return products.find((p) => p.id === productId)?.name || "Unknown";
  };

  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const avgTransaction = sales.length
    ? Math.round(totalRevenue / sales.length)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Sales Records</h1>
         <p className="text-white-500">View all transaction history</p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-primary/10 p-3">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Transactions</p>
              <p className="text-2xl font-bold">{sales.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-success/10 p-3">
              <DollarSign className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold">
                KSh {totalRevenue.toLocaleString()}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-accent/10 p-3">
              <Calendar className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Average Transaction</p>
              <p className="text-2xl font-bold">KSh {avgTransaction.toLocaleString()}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Sales Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-100">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Products</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Payment</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sales.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No sales recorded yet.
                  </td>
                </tr>
              )}
              {sales.map((sale) => (
                <tr key={sale.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {new Date(sale.createdAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {sale.items.map(item => (
                      <div key={item.productId} className="flex justify-between">
                        <span>{getProductName(item.productId)}</span>
                        <Badge variant={item.quantity < 20 ? "destructive" : "default"}>
                          x{item.quantity}
                        </Badge>
                      </div>
                    ))}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{sale.paymentType}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                    KSh {sale.total.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

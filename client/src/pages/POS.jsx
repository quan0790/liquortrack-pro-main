import { useEffect, useState } from "react";
import { Search, Plus, Minus, Trash2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { io } from "socket.io-client";
import jsPDF from "jspdf";

export default function POS({ updateDashboardStats }) {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState([]);
  const [paymentType, setPaymentType] = useState("Cash");

  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.on("inventoryUpdate", ({ products: p, stats }) => {
      setProducts(p);
      updateDashboardStats(stats);
    });

    fetch("/api/products")
      .then(res => res.json())
      .then(data => setProducts(data.products));

    return () => socket.disconnect();
  }, []);

  const filteredProducts = products.filter(
    p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.barcode?.includes(searchTerm) ||
      p.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = product => {
    setCart(prev => {
      const existing = prev.find(i => i.productId === product.id);
      if (existing) return prev.map(i => i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { productId: product.id, name: product.name, price: product.sellingPrice, quantity: 1 }];
    });
    toast.success(`${product.name} added to cart`);
  };

  const updateQuantity = (id, delta) => {
    setCart(prev =>
      prev.map(i => i.productId === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i)
          .filter(i => i.quantity > 0)
    );
  };

  const removeFromCart = id => {
    setCart(prev => prev.filter(i => i.productId !== id));
    toast.info("Item removed from cart");
  };

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const vat = subtotal * 0.16;
  const total = subtotal + vat;

  const handleCheckout = async () => {
    if (!cart.length) return toast.error("Cart is empty");

    try {
      const res = await fetch("/api/sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart, paymentType, total, vat })
      });
      const data = await res.json();
      if (!data.saleId) throw new Error("Sale failed");

      toast.success("Sale completed!");

      const doc = new jsPDF();
      doc.setFontSize(18);
      doc.text("LiquorMIS POS", 105, 20, { align: "center" });
      doc.setFontSize(12);
      doc.text("Smart Management for Your Liquor Store", 105, 28, { align: "center" });
      doc.text(`Receipt ID: ${data.saleId}`, 20, 40);
      doc.text(`Date: ${new Date().toLocaleString()}`, 20, 46);
      doc.text(`Payment Method: ${paymentType}`, 20, 52);

      let y = 60;
      doc.text("Items:", 20, y);
      y += 6;
      cart.forEach(item => {
        doc.text(
          `${item.name} x${item.quantity} @ KSh ${item.price.toLocaleString()} = KSh ${(item.price*item.quantity).toLocaleString()}`,
          20,
          y
        );
        y += 6;
      });

      y += 4;
      doc.text(`Subtotal: KSh ${subtotal.toLocaleString()}`, 20, y);
      y += 6;
      doc.text(`VAT (16%): KSh ${vat.toLocaleString()}`, 20, y);
      y += 6;
      doc.setFontSize(14);
      doc.text(`Total: KSh ${total.toLocaleString()}`, 20, y);

      doc.save(`receipt-${data.saleId}.pdf`);

      setCart([]);
      setSearchTerm("");

    } catch (err) {
      console.error(err);
      toast.error("Sale failed");
    }
  };

  return (
    <div className="grid h-[calc(100vh-4rem)] gap-6 lg:grid-cols-5">
      {/* Header */}
      <div className="lg:col-span-5 mb-4">
        <h1 className="text-3xl font-bold text-gray-900">POS</h1>
        <p className="text-white-500">Quick Sales & Inventory Management</p>
      </div>

      {/* Products Section */}
      <div className="space-y-4 lg:col-span-3">
        <Input
          placeholder="Search by name, barcode, category..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="pl-10 relative"
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.slice(0, 12).map(p => (
            <Card key={p.id} className="cursor-pointer p-4 hover:shadow-lg" onClick={() => addToCart(p)}>
              <div className="flex justify-between">
                <div>
                  <h3 className="font-semibold">{p.name}</h3>
                  <p className="text-sm">{p.bottleSize}</p>
                </div>
                <Badge variant={p.quantity < 20 ? "destructive" : "default"}>{p.quantity}</Badge>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs">{p.category}</span>
                <span className="text-lg font-bold">KSh {p.sellingPrice.toLocaleString()}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Cart Section */}
      <Card className="lg:col-span-2 p-6 space-y-4 bg-gray-50 shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800">Current Sale</h2>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {cart.length === 0 ? (
            <p className="text-center py-8 text-gray-500">Cart is empty</p>
          ) : (
            cart.map(i => (
              <div key={i.productId} className="flex justify-between items-center border p-3 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">{i.name}</p>
                  <p className="text-sm text-gray-600">KSh {i.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" onClick={() => updateQuantity(i.productId, -1)}><Minus className="h-3 w-3"/></Button>
                  <span className="w-8 text-center">{i.quantity}</span>
                  <Button size="sm" variant="outline" onClick={() => updateQuantity(i.productId, 1)}><Plus className="h-3 w-3"/></Button>
                  <Button size="sm" variant="ghost" onClick={() => removeFromCart(i.productId)}><Trash2 className="h-4 w-4 text-destructive"/></Button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="space-y-2 border-t pt-4">
          <div className="flex justify-between text-sm"><span>Subtotal</span><span>KSh {subtotal.toLocaleString()}</span></div>
          <div className="flex justify-between text-sm"><span>VAT 16%</span><span>KSh {vat.toLocaleString()}</span></div>
          <div className="flex justify-between text-xl font-bold"><span>Total</span><span>KSh {total.toLocaleString()}</span></div>
        </div>

        <Select value={paymentType} onValueChange={setPaymentType}>
          <SelectTrigger><SelectValue placeholder="Payment method"/></SelectTrigger>
          <SelectContent>
            <SelectItem value="Cash">Cash</SelectItem>
            <SelectItem value="M-Pesa">M-Pesa</SelectItem>
            <SelectItem value="Card">Card</SelectItem>
          </SelectContent>
        </Select>

        <Button className="w-full gap-2" size="lg" onClick={handleCheckout} disabled={!cart.length}>
          <CreditCard className="h-5 w-5"/> Complete Sale
        </Button>
      </Card>
    </div>
  );
}

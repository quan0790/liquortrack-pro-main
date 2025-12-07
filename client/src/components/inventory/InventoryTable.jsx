// components/inventory/InventoryTable.jsx
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Edit, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function InventoryTable({
  products = [], // default empty array
  onEdit = () => {},
  onDelete = () => {},
}) {
  const getStockStatus = (quantity) => {
    if (quantity === 0) return { label: "Out", variant: "destructive" };
    if (quantity < 10) return { label: "Critical", variant: "destructive" };
    if (quantity < 20) return { label: "Low", variant: "warning" };
    return { label: "OK", variant: "default" };
  };

  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">Product</th>
              <th className="px-6 py-3 text-left">Category</th>
              <th className="px-6 py-3 text-center">Qty</th>
              <th className="px-6 py-3">Buying</th>
              <th className="px-6 py-3">Selling</th>
              <th className="px-6 py-3">Supplier</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            <AnimatePresence>
              {products.map((product) => {
                const stock = getStockStatus(product.quantity);

                return (
                  <motion.tr
                    key={product.barcode || product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="px-6 py-3">{product.name}</td>
                    <td className="px-6 py-3">
                      <Badge>{product.category}</Badge>
                    </td>
                    <td className="px-6 py-3 text-center">{product.quantity}</td>
                    <td className="px-6 py-3">KSh {product.buyingPrice}</td>
                    <td className="px-6 py-3">KSh {product.sellingPrice}</td>
                    <td className="px-6 py-3">{product.supplier}</td>
                    <td className="px-6 py-3">
                      <Badge variant={stock.variant}>{stock.label}</Badge>
                    </td>
                    <td className="px-6 py-3 flex justify-end gap-2">
                      <Button variant="ghost" onClick={() => onEdit(product)}>
                        <Edit />
                      </Button>
                      <Button variant="ghost" onClick={() => onDelete(product.barcode)}>
                        <Trash2 />
                      </Button>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </Card>
  );
}

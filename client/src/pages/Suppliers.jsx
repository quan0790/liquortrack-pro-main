import { useEffect, useState } from "react";
import { Plus, Mail, Phone, MapPin, Edit, Box, Users } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalBody, ModalFooter } from "../components/ui/Modal";
import { Input } from "../components/ui/input";
import { toast } from "sonner";
import { io } from "socket.io-client";

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showProductsModal, setShowProductsModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [newSupplier, setNewSupplier] = useState({ name: "", contact: "", email: "", address: "" });

  useEffect(() => {
    fetchSuppliers();
    fetchProducts();

    const socket = io("http://localhost:5000");
    socket.on("supplierUpdate", updatedSuppliers => setSuppliers(updatedSuppliers));
    socket.on("inventoryUpdate", updatedProducts => setProducts(updatedProducts));
    return () => socket.disconnect();
  }, []);

  const fetchSuppliers = async () => {
    const res = await fetch("/api/suppliers");
    const data = await res.json();
    setSuppliers(data.suppliers || []);
  };

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data.products || []);
  };

  const handleAddSupplier = async () => {
    if (!newSupplier.name || !newSupplier.contact) return toast.error("Name and contact required");
    try {
      const res = await fetch("/api/suppliers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSupplier)
      });
      const data = await res.json();
      if (!data.id) throw new Error("Failed to add supplier");
      setSuppliers(prev => [...prev, data]);
      toast.success("Supplier added successfully");
      setNewSupplier({ name: "", contact: "", email: "", address: "" });
      setShowAddModal(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to add supplier");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Suppliers</h1>
          <p className="text-white-500">Manage supplier relationships and track inventory</p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4" /> Add Supplier
        </Button>
      </div>

      {/* Suppliers Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {suppliers.map(supplier => {
          const supplierProducts = products.filter(p => p.supplier === supplier.name);
          const totalValue = supplierProducts.reduce((sum, p) => sum + p.sellingPrice * p.quantity, 0);

          return (
            <Card 
              key={supplier.id} 
              className="p-6 hover:shadow-xl transition-transform transform hover:-translate-y-1 cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{supplier.name}</h3>
                  <Badge variant="success" className="mt-2">Active</Badge>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">
                  {supplier.name.charAt(0)}
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600"><Phone className="h-4 w-4" /> {supplier.contact}</div>
                <div className="flex items-center gap-2 text-sm text-gray-600"><Mail className="h-4 w-4" /> {supplier.email || "N/A"}</div>
                <div className="flex items-center gap-2 text-sm text-gray-600"><MapPin className="h-4 w-4" /> {supplier.address || "N/A"}</div>
              </div>

              {/* Stats */}
              <div className="border-t border-gray-200 pt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Products</p>
                  <p className="text-lg font-bold text-gray-900">{supplierProducts.length}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Total Value</p>
                  <p className="text-lg font-bold text-gray-900">KSh {Math.round(totalValue / 1000)}K</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-4">
                <Button 
                  variant="outline" 
                  className="flex-1 hover:bg-blue-50" 
                  size="sm" 
                  onClick={() => { setSelectedSupplier(supplier); setShowProductsModal(true); }}
                >
                  <Box className="h-4 w-4 mr-1"/> View Products
                </Button>
                <Button variant="outline" className="flex-1 hover:bg-blue-50" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Add Supplier Modal */}
      <Modal open={showAddModal} onOpenChange={setShowAddModal}>
        <ModalContent className="bg-white rounded-lg shadow-lg">
          <ModalHeader>
            <ModalTitle>Add New Supplier</ModalTitle>
          </ModalHeader>
          <ModalBody className="space-y-4">
            <Input placeholder="Name" value={newSupplier.name} onChange={e => setNewSupplier({...newSupplier, name: e.target.value})}/>
            <Input placeholder="Contact" value={newSupplier.contact} onChange={e => setNewSupplier({...newSupplier, contact: e.target.value})}/>
            <Input placeholder="Email" value={newSupplier.email} onChange={e => setNewSupplier({...newSupplier, email: e.target.value})}/>
            <Input placeholder="Address" value={newSupplier.address} onChange={e => setNewSupplier({...newSupplier, address: e.target.value})}/>
          </ModalBody>
          <ModalFooter>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full" onClick={handleAddSupplier}>Add Supplier</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* View Products Modal */}
      <Modal open={showProductsModal} onOpenChange={setShowProductsModal}>
        <ModalContent className="bg-white rounded-lg shadow-lg">
          <ModalHeader>
            <ModalTitle>{selectedSupplier?.name} Products</ModalTitle>
          </ModalHeader>
          <ModalBody className="space-y-2 max-h-96 overflow-y-auto">
            {products.filter(p => p.supplier === selectedSupplier?.name).map(p => (
              <div key={p.id} className="flex justify-between p-2 border-b hover:bg-gray-50 rounded">
                <span>{p.name}</span>
                <span>KSh {p.sellingPrice.toLocaleString()}</span>
              </div>
            ))}
            {!products.filter(p => p.supplier === selectedSupplier?.name).length && <p className="text-gray-500">No products</p>}
          </ModalBody>
        </ModalContent>
      </Modal>
    </div>
  );
}

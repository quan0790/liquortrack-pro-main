
import InventoryFilters from "./InventoryFilters";
import InventoryTable from "./InventoryTable";
import ProductModal from "./ProductModal";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { useInventory } from "./useInventory";

export default function InventoryPage() {
  const inv = useInventory();

  const deleteProduct = async (id) => {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    inv.setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const submitProduct = async () => {
    const method = inv.editProduct ? "PUT" : "POST";
    const url = inv.editProduct
      ? `/api/products/${inv.editProduct.id}`
      : `/api/products`;

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(inv.formData),
    });

    inv.setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Inventory Management</h1>

        <Button onClick={() => inv.setShowModal(true)}>
          <Plus /> Add Product
        </Button>
      </div>

      <InventoryFilters
        searchTerm={inv.searchTerm}
        setSearchTerm={inv.setSearchTerm}
        selectedCategory={inv.selectedCategory}
        setSelectedCategory={inv.setSelectedCategory}
        categories={inv.categories}
      />

      <InventoryTable
        products={inv.filteredProducts}
        onEdit={(p) => {
          inv.setEditProduct(p);
          inv.setFormData(p);
          inv.setShowModal(true);
        }}
        onDelete={deleteProduct}
      />

      <ProductModal
        show={inv.showModal}
        setShow={inv.setShowModal}
        formData={inv.formData}
        setFormData={inv.setFormData}
        categories={inv.categories}
        onSubmit={submitProduct}
        isEdit={!!inv.editProduct}
      />

      <p className="text-gray-500 text-sm text-center">
        Showing {inv.filteredProducts.length} of {inv.products.length} products
      </p>
    </div>
  );
}

// src/pages/Inventory.jsx
import React, { useState, useEffect } from "react";
import InventoryFilters from "../components/inventory/InventoryFilters";
import InventoryTable from "../components/inventory/InventoryTable";
import ProductModal from "../components/inventory/ProductModal";
import useInventory from "../components/inventory/useInventory";
import { Button } from "../components/ui/button";

const DEFAULT_CATEGORIES = [
  "Whisky",
  "Wine",
  "Vodka",
  "Rum",
  "Gin",
  "Brandy",
  "Beer",
];

const Inventory = () => {
  const {
    filteredProducts,
    categories,
    setCategories,
    showModal,
    setShowModal,
    editProduct,
    setEditProduct,
    formData,
    setFormData,
    setProducts,
  } = useInventory();

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Merge default categories + user-added categories (no duplicates)
  const mergedCategories = [
    "All",
    ...Array.from(new Set([...DEFAULT_CATEGORIES, ...categories])),
  ];

  // Filter products based on search and category
  const filteredInventory = filteredProducts?.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.barcode?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.supplier?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.bottleSize?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" || item.category === categoryFilter;

    return matchesSearch && matchesCategory;
  }) || [];

  useEffect(() => {
    // Ensure default categories exist inside global categories
    setCategories((prev) =>
      Array.from(new Set([...prev, ...DEFAULT_CATEGORIES]))
    );
  }, []);

  // Handle save product (Add or Edit)
  const handleSave = (productData) => {
    if (!categories.includes(productData.category)) {
      setCategories((prev) => [...prev, productData.category]);
    }

    if (editProduct) {
      // Update product
      const updatedProducts = filteredProducts.map((p) =>
        p.barcode === editProduct.barcode ? { ...p, ...productData } : p
      );
      setProducts(updatedProducts);
    } else {
      // Add product
      setProducts([...filteredProducts, productData]);
    }

    setShowModal(false);
    setEditProduct(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Inventory</h2>
        <Button
          onClick={() => {
            setEditProduct(null);
            setFormData({
              name: "",
              barcode: "",
              category: "",
              bottleSize: "",
              quantity: 0,
              buyingPrice: 0,
              sellingPrice: 0,
              supplier: "",
            });
            setShowModal(true);
          }}
        >
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <InventoryFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        categories={mergedCategories}
      />

      {/* Table */}
      <InventoryTable
        inventory={filteredInventory}
        onEdit={(product) => {
          setEditProduct(product);
          setFormData(product);
          setShowModal(true);
        }}
      />

      {/* Modal */}
      <ProductModal
        isOpen={showModal}
        onClose={() => {
          setEditProduct(null);
          setShowModal(false);
        }}
        onSave={handleSave}
        initialData={editProduct}
        categories={mergedCategories.filter((c) => c !== "All")}
        setCategories={setCategories}
      />
    </div>
  );
};

export default Inventory;

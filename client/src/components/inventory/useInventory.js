// src/components/inventory/useInventory.js
import { useState, useEffect } from "react";
// import { io } from "socket.io-client"; // Uncomment if you have a running Socket.IO server
import { drinksCategories } from "../../data/drinksCategories";

export default function useInventory() {
  // Products state
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All", ...drinksCategories]);

  // Filter/search state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Modal and form state
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    barcode: "",
    category: "",
    bottleSize: "",
    quantity: 0,
    buyingPrice: 0,
    sellingPrice: 0,
    supplier: "",
  });

  // Optional loading state
  const [loading, setLoading] = useState(false);

  // Fetch or mock initial products
  useEffect(() => {
    setLoading(true);

    // Mock products for testing
    const mockProducts = [
      {
        id: 1,
        name: "Jameson Whisky",
        barcode: "123456789",
        category: "Whisky",
        bottleSize: "750ml",
        quantity: 25,
        buyingPrice: 2000,
        sellingPrice: 2500,
        supplier: "Supplier A",
      },
      {
        id: 2,
        name: "Chardonnay Wine",
        barcode: "987654321",
        category: "Wine",
        bottleSize: "750ml",
        quantity: 12,
        buyingPrice: 1500,
        sellingPrice: 1800,
        supplier: "Supplier B",
      },
    ];

    setProducts(mockProducts);
    setCategories((prev) => Array.from(new Set([...prev, ...drinksCategories])));
    setLoading(false);

    // Optional Socket.IO connection
    /*
    const socket = io("http://localhost:5000");
    socket.on("inventoryUpdate", (data) => {
      setProducts(data.products || []);
      setCategories(["All", ...drinksCategories, ...(data.categories || [])]);
    });
    return () => socket.disconnect();
    */
  }, []);

  // Filtered products based on searchTerm & selectedCategory
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.barcode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.supplier?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.bottleSize?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return {
    products,
    filteredProducts,
    categories,
    setCategories,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    showModal,
    setShowModal,
    editProduct,
    setEditProduct,
    formData,
    setFormData,
    setProducts,
    loading,
  };
}

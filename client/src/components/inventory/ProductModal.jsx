import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "../ui/select";

const ProductModal = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  categories,
  setCategories,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    price: "",
    quantity: "",
    category: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: "",
        sku: "",
        price: "",
        quantity: "",
        category: "",
      });
    }
  }, [initialData]);

  const handleSubmit = () => {
    if (!formData.name || !formData.price || !formData.category) {
      return;
    }

    // Add new category if typed
    if (!categories.includes(formData.category)) {
      setCategories((prev) => [...prev, formData.category]);
    }

    onSave(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="space-y-6">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Product" : "Add Product"}
          </DialogTitle>
        </DialogHeader>

        {/* Product Name */}
        <div className="space-y-1">
          <label className="text-sm font-medium">Product Name</label>
          <Input
            value={formData.name}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, name: e.target.value }))
            }
          />
        </div>

        {/* SKU */}
        <div className="space-y-1">
          <label className="text-sm font-medium">SKU</label>
          <Input
            value={formData.sku}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, sku: e.target.value }))
            }
          />
        </div>

        {/* Price */}
        <div className="space-y-1">
          <label className="text-sm font-medium">Price (KES)</label>
          <Input
            type="number"
            value={formData.price}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, price: e.target.value }))
            }
          />
        </div>

        {/* Quantity */}
        <div className="space-y-1">
          <label className="text-sm font-medium">Quantity</label>
          <Input
            type="number"
            value={formData.quantity}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, quantity: e.target.value }))
            }
          />
        </div>

        {/* CATEGORY FIELD */}
        <div className="space-y-1">
          <label className="text-sm font-medium">Category</label>

          <div className="flex gap-2">

            {/* Select existing category */}
            <Select
              value={formData.category}
              onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, category: value }))
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>

              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Input Add New Category */}
            <Input
              placeholder="New category"
              onBlur={(e) => {
                const newCat = e.target.value.trim();
                if (newCat && !categories.includes(newCat)) {
                  setCategories((prev) => [...prev, newCat]);
                  setFormData((prev) => ({ ...prev, category: newCat }));
                }
              }}
            />
          </div>
        </div>

        <Button className="w-full" onClick={handleSubmit}>
          {initialData ? "Save Changes" : "Add Product"}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;

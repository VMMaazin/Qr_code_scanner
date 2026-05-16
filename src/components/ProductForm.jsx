import { useEffect, useState } from "react";
import { Save, X } from "lucide-react";
import Button from "./Button.jsx";
import GlassCard from "./GlassCard.jsx";

const emptyForm = {
  productId: "",
  name: "",
  price: "",
  expiryDate: "",
  stock: "",
  image: "",
};

const ProductForm = ({ editingProduct, isSaving, onCancel, onSubmit }) => {
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (!editingProduct) {
      setForm(emptyForm);
      setImageFile(null);
      return;
    }

    setForm({
      productId: editingProduct.productId,
      name: editingProduct.name,
      price: editingProduct.price,
      expiryDate: editingProduct.expiryDate?.slice(0, 10),
      stock: editingProduct.stock,
      image: editingProduct.image || "",
    });
    setImageFile(null);
  }, [editingProduct]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    
    const submitData = {
      product_id: form.productId,
      name: form.name,
      price: Number(form.price),
      expiry_date: form.expiryDate,
      stock: Number(form.stock),
      image_url: form.image
    };

    if (imageFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        submitData.image_url = reader.result;
        onSubmit(submitData);
      };
      reader.readAsDataURL(imageFile);
    } else {
      onSubmit(submitData);
    }
  };

  return (
    <GlassCard>
      <div className="mb-5">
        <h2 className="text-xl font-black">{editingProduct ? "Edit Product" : "Add Product"}</h2>
        <p className="text-sm text-white/50">Manage products that can be fetched by QR product ID.</p>
      </div>
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className="label">Product ID</span>
            <input className="input mt-2" name="productId" value={form.productId} onChange={updateField} placeholder="PRD101" />
          </label>
          <label>
            <span className="label">Name</span>
            <input className="input mt-2" name="name" value={form.name} onChange={updateField} placeholder="Oreo Biscuit" />
          </label>
          <label>
            <span className="label">Price</span>
            <input className="input mt-2" name="price" type="number" min="0" value={form.price} onChange={updateField} />
          </label>
          <label>
            <span className="label">Stock</span>
            <input className="input mt-2" name="stock" type="number" min="0" value={form.stock} onChange={updateField} />
          </label>
          <label>
            <span className="label">Expiry Date</span>
            <input className="input mt-2" name="expiryDate" type="date" value={form.expiryDate} onChange={updateField} />
          </label>
          <label>
            <span className="label">Image Upload</span>
            <input
              className="input mt-2 file:mr-3 file:rounded-md file:border-0 file:bg-mint file:px-3 file:py-1.5 file:text-sm file:font-bold file:text-ink"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => setImageFile(event.target.files?.[0] || null)}
            />
          </label>
        </div>
        <label>
          <span className="label">Image URL</span>
          <input className="input mt-2" name="image" value={form.image} onChange={updateField} placeholder="https://..." />
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={isSaving}>
            <Save className="h-4 w-4" />
            {isSaving ? "Saving..." : editingProduct ? "Update Product" : "Create Product"}
          </Button>
          {editingProduct && (
            <Button variant="secondary" onClick={onCancel}>
              <X className="h-4 w-4" />
              Cancel Edit
            </Button>
          )}
        </div>
      </form>
    </GlassCard>
  );
};

export default ProductForm;

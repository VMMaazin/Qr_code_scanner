import { useEffect, useState } from "react";
import { Edit3, RefreshCw, Trash2 } from "lucide-react";
import api from "../api/axios.js";
import Button from "../components/Button.jsx";
import GlassCard from "../components/GlassCard.jsx";
import ProductForm from "../components/ProductForm.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { formatCurrency, getExpiryInfo } from "../utils/product.js";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { notify } = useToast();

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const response = await api.get("/products");
      setProducts(response.data.data);
    } catch (error) {
      notify(error.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const saveProduct = async (formData) => {
    setIsSaving(true);
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct.productId}`, formData);
        notify("Product updated successfully.", "success");
      } else {
        await api.post("/products", formData);
        notify("Product created successfully.", "success");
      }
      setEditingProduct(null);
      await loadProducts();
    } catch (error) {
      notify(error.message, "error");
    } finally {
      setIsSaving(false);
    }
  };

  const deleteProduct = async (productId) => {
    const confirmed = window.confirm(`Delete ${productId}?`);
    if (!confirmed) return;

    try {
      await api.delete(`/products/${productId}`);
      notify("Product deleted.", "success");
      await loadProducts();
    } catch (error) {
      notify(error.message, "error");
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <ProductForm
        editingProduct={editingProduct}
        isSaving={isSaving}
        onCancel={() => setEditingProduct(null)}
        onSubmit={saveProduct}
      />

      <GlassCard>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-black">Admin Dashboard</h1>
            <p className="text-sm text-white/50">Create, edit, and remove QR-linked products.</p>
          </div>
          <Button variant="secondary" onClick={loadProducts}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>

        {isLoading ? (
          <div className="grid gap-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-20 animate-pulse rounded-lg bg-white/10" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-lg border border-dashed border-line p-8 text-center text-white/50">
            No products yet. Add your first item from the form.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-left text-sm">
              <thead className="text-xs uppercase tracking-wider text-white/45">
                <tr>
                  <th className="px-3 py-2">Product</th>
                  <th className="px-3 py-2">Price</th>
                  <th className="px-3 py-2">Expiry</th>
                  <th className="px-3 py-2">Stock</th>
                  <th className="px-3 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const expiry = getExpiryInfo(product.expiryDate);
                  return (
                    <tr key={product.productId} className="bg-white/5">
                      <td className="rounded-l-lg px-3 py-3">
                        <span className="block font-bold">{product.name}</span>
                        <span className="text-xs text-mint">{product.productId}</span>
                      </td>
                      <td className="px-3 py-3 text-white/70">{formatCurrency(product.price)}</td>
                      <td className="px-3 py-3">
                        <StatusBadge tone={expiry.tone}>{expiry.label}</StatusBadge>
                      </td>
                      <td className="px-3 py-3">
                        <StatusBadge tone={product.stock > 0 ? "success" : "danger"}>
                          {product.stock > 0 ? product.stock : "Out"}
                        </StatusBadge>
                      </td>
                      <td className="rounded-r-lg px-3 py-3">
                        <div className="flex justify-end gap-2">
                          <Button variant="secondary" onClick={() => setEditingProduct(product)} aria-label="Edit product">
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="danger" onClick={() => deleteProduct(product.productId)} aria-label="Delete product">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default AdminDashboard;

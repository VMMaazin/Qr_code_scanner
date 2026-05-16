import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Edit3, RefreshCw, Trash2, Printer, Package, DollarSign, AlertTriangle, XCircle } from "lucide-react";
import { supabase } from "../lib/supabase.js";
import Button from "../components/Button.jsx";
import GlassCard from "../components/GlassCard.jsx";
import ProductForm from "../components/ProductForm.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { formatCurrency, getExpiryInfo, getImageUrl } from "../utils/product.js";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedQr, setSelectedQr] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const { notify } = useToast();

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*");

      if (error) throw error;
      setProducts(data || []);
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
        const { error } = await supabase
          .from("products")
          .update(formData)
          .eq("product_id", editingProduct.product_id || editingProduct.productId);

        if (error) throw error;
        notify("Product updated successfully.", "success");
      } else {
        const { error } = await supabase
          .from("products")
          .insert([formData]);

        if (error) throw error;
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
      const { error } = await supabase
        .from("products")
        .delete()
        .eq("product_id", productId);

      if (error) throw error;
      notify("Product deleted.", "success");
      await loadProducts();
    } catch (error) {
      notify(error.message, "error");
    }
  };

  const totalValue = products.reduce((acc, p) => acc + (p.price || 0) * (p.stock || 0), 0);
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock < 5).length;
  const outOfStockCount = products.filter((p) => p.stock <= 0).length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="grid gap-6 xl:grid-cols-[420px_1fr] print:block"
    >
      <div className="print:hidden">
        <ProductForm
          editingProduct={editingProduct}
          isSaving={isSaving}
          onCancel={() => setEditingProduct(null)}
          onSubmit={saveProduct}
        />
      </div>

      <div className="print:hidden">
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <GlassCard className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-mint/20 p-2 text-mint"><Package className="h-5 w-5" /></div>
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider">Products</p>
                <p className="text-xl font-bold">{products.length}</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-mint/20 p-2 text-mint"><DollarSign className="h-5 w-5" /></div>
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider">Total Value</p>
                <p className="text-xl font-bold">{formatCurrency(totalValue)}</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-amber/20 p-2 text-amber"><AlertTriangle className="h-5 w-5" /></div>
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider">Low Stock</p>
                <p className="text-xl font-bold">{lowStockCount}</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-red-500/20 p-2 text-red-500"><XCircle className="h-5 w-5" /></div>
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider">Out of Stock</p>
                <p className="text-xl font-bold">{outOfStockCount}</p>
              </div>
            </div>
          </GlassCard>
        </div>

        <GlassCard>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-black">Admin Dashboard</h1>
              <p className="text-sm text-white/50">Create, edit, and remove QR-linked products.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => window.print()}>
                <Printer className="h-4 w-4" />
                Print Labels
              </Button>
              <Button variant="secondary" onClick={loadProducts}>
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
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
                  <th className="px-3 py-2">QR Code</th>
                  <th className="px-3 py-2">Price</th>
                  <th className="px-3 py-2">Expiry</th>
                  <th className="px-3 py-2">Stock</th>
                  <th className="px-3 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const expiry = getExpiryInfo(product.expiry_date || product.expiryDate);
                  const pId = product.product_id || product.productId;
                  const imgUrl = product.image_url || product.image;
                  return (
                    <motion.tr 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * (products.indexOf(product) % 10) }}
                      key={pId} 
                      className="bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <td className="rounded-l-lg px-3 py-3">
                        <div className="flex items-center gap-3">
                          {imgUrl ? (
                            <button 
                              className="cursor-pointer transition-transform hover:scale-105 hover:opacity-80 focus:outline-none"
                              onClick={() => setSelectedImage(getImageUrl(imgUrl))}
                              title="Click to view image"
                            >
                              <img src={getImageUrl(imgUrl)} alt={product.name} className="h-10 w-10 rounded object-cover border border-line bg-white/5" />
                            </button>
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded bg-white/5 border border-line text-[10px] text-white/40">N/A</div>
                          )}
                          <div>
                            <span className="block font-bold">{product.name}</span>
                            <span className="text-xs text-mint">{pId}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <button 
                          className="rounded bg-white p-1 inline-block cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => setSelectedQr(pId)}
                          title="Click to enlarge"
                        >
                          <QRCodeSVG value={pId} size={48} />
                        </button>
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
                          <Button variant="danger" onClick={() => deleteProduct(pId)} aria-label="Delete product">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>
    </div>

      <div className="hidden print:block print:w-full print:bg-white print:text-black print:p-8">
        <h1 className="text-3xl font-black mb-8 text-center border-b pb-4 border-black/10">Inventory QR Labels</h1>
        <div className="grid grid-cols-4 gap-8">
          {products.map((product) => {
            const pId = product.product_id || product.productId;
            return (
              <div key={pId} className="flex flex-col items-center justify-center p-4 border-2 border-black/20 border-dashed rounded-xl break-inside-avoid">
                <QRCodeSVG value={pId} size={120} />
                <h2 className="mt-4 text-lg font-bold text-center leading-tight">{product.name}</h2>
                <p className="text-sm font-mono text-black/60">{pId}</p>
                <p className="font-bold mt-1">{formatCurrency(product.price)}</p>
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedQr && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedQr(null)}
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="rounded-2xl bg-white p-8 shadow-2xl" 
              onClick={(e) => e.stopPropagation()}
            >
            <div className="mb-6 flex justify-center">
              <QRCodeSVG value={selectedQr} size={300} />
            </div>
            <p className="text-center text-xl font-black text-ink uppercase tracking-widest">{selectedQr}</p>
            <p className="mb-6 text-center text-sm text-ink/60">Scan this code using the Scanner Dashboard.</p>
            <button 
              className="w-full rounded-lg bg-ink/5 py-3 font-bold text-ink transition hover:bg-ink/10"
              onClick={() => setSelectedQr(null)}
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}

      {selectedImage && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative max-h-[90vh] max-w-[90vw] overflow-hidden rounded-2xl bg-white shadow-2xl" 
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selectedImage} alt="Product" className="max-h-[80vh] max-w-full object-contain" />
            <button 
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdminDashboard;

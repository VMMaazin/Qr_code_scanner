import { useCallback, useState } from "react";
import { Link2, Search } from "lucide-react";
import api from "../api/axios.js";
import Button from "../components/Button.jsx";
import GlassCard from "../components/GlassCard.jsx";
import HistoryList from "../components/HistoryList.jsx";
import ProductCard from "../components/ProductCard.jsx";
import StreamScanner from "../components/StreamScanner.jsx";
import { useToast } from "../context/ToastContext.jsx";

const ScannerDashboard = () => {
  const [streamUrl, setStreamUrl] = useState("http://10.167.194.192/stream");
  const [activeStreamUrl, setActiveStreamUrl] = useState("");
  const [product, setProduct] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const { notify } = useToast();

  const fetchProduct = useCallback(
    async (rawProductId) => {
      const productId = rawProductId.trim().toUpperCase();

      if (!productId) {
        notify("Invalid QR code detected.", "error");
        return;
      }

      setLoading(true);
      try {
        const response = await api.get(`/products/${productId}`);
        setProduct(response.data.data);
        setHistory((current) => [{ productId, scannedAt: new Date().toISOString() }, ...current.slice(0, 9)]);
        notify(`Product ${productId} found.`, "success");
      } catch (error) {
        setProduct(null);
        notify(error.message || `No product found for ${productId}.`, "error");
      } finally {
        setLoading(false);
      }
    },
    [notify]
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <GlassCard>
          <label className="label">ESP32-CAM Stream URL</label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Link2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                className="input pl-10"
                value={streamUrl}
                onChange={(event) => setStreamUrl(event.target.value)}
                placeholder="http://10.167.194.192/stream"
              />
            </div>
            <Button onClick={() => setActiveStreamUrl(streamUrl.trim())}>
              <Search className="h-4 w-4" />
              Connect
            </Button>
          </div>
        </GlassCard>

        <StreamScanner streamUrl={activeStreamUrl} onDetected={fetchProduct} />

        {loading ? (
          <GlassCard>
            <div className="h-32 animate-pulse rounded-lg bg-white/10" />
          </GlassCard>
        ) : (
          <ProductCard product={product} />
        )}
      </div>

      <HistoryList items={history} onSelect={fetchProduct} />
    </div>
  );
};

export default ScannerDashboard;

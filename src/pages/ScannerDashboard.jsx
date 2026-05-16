import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Link2, Search, Smartphone } from "lucide-react";
import { supabase } from "../lib/supabase.js";
import Button from "../components/Button.jsx";
import GlassCard from "../components/GlassCard.jsx";
import HistoryList from "../components/HistoryList.jsx";
import ProductCard from "../components/ProductCard.jsx";
import StreamScanner from "../components/StreamScanner.jsx";
import { useToast } from "../context/ToastContext.jsx";

const ScannerDashboard = () => {
  const [streamUrl, setStreamUrl] = useState("http://172.24.101.192:81/stream");
  const [activeStreamUrl, setActiveStreamUrl] = useState("");
  const [product, setProduct] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("esp32"); // 'esp32' or 'webcam'
  const [showOverlay, setShowOverlay] = useState(false);
  const scannerRef = useRef(null);
  const { notify } = useToast();

  const playBeep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.value = 800;
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.05);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.2);
    } catch (e) {
      console.warn("Audio not supported", e);
    }
  };

  const fetchProduct = useCallback(
    async (rawProductId) => {
      const productId = rawProductId.trim();

      if (!productId) {
        notify("Invalid QR code detected.", "error");
        return;
      }

      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .ilike("product_id", productId)
          .maybeSingle();

        if (error) throw error;
        if (!data) throw new Error("Product not found in database.");

        setProduct(data);
        setHistory((current) => [{ productId, scannedAt: new Date().toISOString() }, ...current.slice(0, 9)]);
        notify(`Product ${productId} found.`, "success");
        playBeep();
        setShowOverlay(true);
        setTimeout(() => {
          setShowOverlay(false);
          setProduct(null);
          if (scannerRef.current) scannerRef.current.resumeScanner();
        }, 3000);
      } catch (error) {
        setProduct(null);
        notify(error.message || `No product found for ${productId}.`, "error");
        if (scannerRef.current) scannerRef.current.resumeScanner();
      } finally {
        setLoading(false);
      }
    },
    [notify]
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="grid gap-6 lg:grid-cols-[1fr_360px]"
    >
      <div className="space-y-6">
        <div className="flex rounded-lg bg-white/5 p-1">
          <button
            className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 text-sm font-bold transition-colors ${
              mode === "esp32" ? "bg-mint text-ink" : "text-white/50 hover:text-white"
            }`}
            onClick={() => setMode("esp32")}
          >
            <Link2 className="h-4 w-4" />
            ESP32-CAM
          </button>
          <button
            className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 text-sm font-bold transition-colors ${
              mode === "webcam" ? "bg-mint text-ink" : "text-white/50 hover:text-white"
            }`}
            onClick={() => setMode("webcam")}
          >
            <Camera className="h-4 w-4" />
            Laptop Camera
          </button>
        </div>

        {mode === "esp32" && (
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
        )}

        <StreamScanner ref={scannerRef} streamUrl={activeStreamUrl} mode={mode} onDetected={fetchProduct} />
      </div>

      <HistoryList items={history} onSelect={fetchProduct} />

      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-mint border-t-transparent shadow-glow" />
          </motion.div>
        )}

        {showOverlay && product && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full max-w-md"
            >
              <ProductCard product={product} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ScannerDashboard;

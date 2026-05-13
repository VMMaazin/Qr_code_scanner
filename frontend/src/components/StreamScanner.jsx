import { useEffect, useMemo, useRef, useState } from "react";
import jsQR from "jsqr";
import { Play, Radio, Square } from "lucide-react";
import { API_BASE_URL } from "../api/axios.js";
import Button from "./Button.jsx";
import GlassCard from "./GlassCard.jsx";
import StatusBadge from "./StatusBadge.jsx";

const StreamScanner = ({ streamUrl, onDetected }) => {
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const lastCodeRef = useRef("");
  const [isScanning, setIsScanning] = useState(false);
  const [status, setStatus] = useState("Waiting for stream URL");
  const [connected, setConnected] = useState(false);
  const [scanAttempts, setScanAttempts] = useState(0);

  const proxiedStreamUrl = useMemo(() => {
    if (!streamUrl) return "";
    return `${API_BASE_URL}/api/stream-proxy?url=${encodeURIComponent(streamUrl)}`;
  }, [streamUrl]);

  useEffect(() => {
    setConnected(false);
    setStatus(streamUrl ? "Ready to connect" : "Waiting for stream URL");
    lastCodeRef.current = "";
  }, [streamUrl]);

  useEffect(() => {
    if (!isScanning) return undefined;

    const intervalId = window.setInterval(() => {
      const image = imageRef.current;
      const canvas = canvasRef.current;

      if (!image || !canvas || !image.complete || image.naturalWidth === 0) {
        return;
      }

      const context = canvas.getContext("2d", { willReadFrequently: true });
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      try {
        setScanAttempts((current) => current + 1);
        const frame = context.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(frame.data, frame.width, frame.height);

        if (code?.data && code.data !== lastCodeRef.current) {
          lastCodeRef.current = code.data;
          setStatus(`Detected ${code.data}`);
          setIsScanning(false);
          onDetected(code.data.trim());
          return;
        }

        setStatus("Scanning frames for QR code");
      } catch {
        setStatus("Unable to read stream pixels. Check stream proxy and host allowlist.");
      }
    }, 450);

    return () => window.clearInterval(intervalId);
  }, [isScanning, onDetected]);

  return (
    <GlassCard>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black">ESP32-CAM Live Stream</h2>
          <p className="text-sm text-white/50">{status}</p>
        </div>
        <StatusBadge tone={connected ? "success" : "neutral"}>
          <Radio className="mr-1 h-3.5 w-3.5" />
          {connected ? "Connected" : "Disconnected"}
        </StatusBadge>
      </div>

      <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-black">
        {proxiedStreamUrl ? (
          <img
            ref={imageRef}
            crossOrigin="anonymous"
            className="h-full w-full object-contain"
            src={proxiedStreamUrl}
            alt="ESP32-CAM stream"
            onLoad={() => {
              setConnected(true);
              setStatus("Stream connected");
            }}
            onError={() => {
              setConnected(false);
              setStatus("Stream connection failed");
            }}
          />
        ) : (
          <div className="grid h-full place-items-center text-center text-sm text-white/45">
            Enter your ESP32-CAM stream URL to begin.
          </div>
        )}
        {isScanning && <div className="absolute inset-x-8 top-1/2 h-0.5 animate-pulse bg-mint shadow-[0_0_24px_#30E3B3]" />}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button
          className="flex-1"
          disabled={!proxiedStreamUrl || isScanning}
          onClick={() => {
            lastCodeRef.current = "";
            setScanAttempts(0);
            setStatus("Scanning frames for QR code");
            setIsScanning(true);
          }}
        >
          <Play className="h-4 w-4" />
          Start Scanner
        </Button>
        <Button className="flex-1" variant="secondary" disabled={!isScanning} onClick={() => setIsScanning(false)}>
          <Square className="h-4 w-4" />
          Stop Scanner
        </Button>
      </div>
      {isScanning && (
        <p className="mt-3 text-xs text-white/45">
          Frames checked: {scanAttempts}. Hold the QR code steady, flat, and close enough to fill the center area.
        </p>
      )}
    </GlassCard>
  );
};

export default StreamScanner;

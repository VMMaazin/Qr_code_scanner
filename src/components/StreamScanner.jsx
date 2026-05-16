import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import jsQR from "jsqr";
import { Play, Radio, Square } from "lucide-react";
import Button from "./Button.jsx";
import GlassCard from "./GlassCard.jsx";
import StatusBadge from "./StatusBadge.jsx";

const StreamScanner = forwardRef(({ streamUrl, mode = "esp32", onDetected }, ref) => {
  const imageRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const lastCodeRef = useRef("");
  const [isScanning, setIsScanning] = useState(false);
  const [status, setStatus] = useState("Waiting for stream URL");
  const [connected, setConnected] = useState(false);
  const [scanAttempts, setScanAttempts] = useState(0);

  useImperativeHandle(ref, () => ({
    resumeScanner: () => {
      lastCodeRef.current = "";
      setScanAttempts(0);
      setStatus("Scanning frames for QR code");
      setIsScanning(true);
    }
  }));

  const proxiedStreamUrl = useMemo(() => {
    if (!streamUrl) return "";
    return streamUrl; // Using directly without a backend proxy
  }, [streamUrl]);

  useEffect(() => {
    if (mode === "webcam") return;
    setConnected(false);
    setStatus(streamUrl ? "Ready to connect" : "Waiting for stream URL");
    lastCodeRef.current = "";
  }, [streamUrl, mode]);

  useEffect(() => {
    let stream = null;

    const setupWebcam = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setConnected(true);
        setStatus("Laptop Camera connected");
      } catch (err) {
        setConnected(false);
        setStatus("Camera access denied or unavailable");
      }
    };

    if (mode === "webcam") {
      setupWebcam();
    } else {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
        videoRef.current.srcObject = null;
      }
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [mode]);

  useEffect(() => {
    if (!isScanning) return undefined;

    const intervalId = window.setInterval(() => {
      const source = mode === "webcam" ? videoRef.current : imageRef.current;
      const canvas = canvasRef.current;

      if (!source || !canvas) return;

      let width = 0;
      let height = 0;

      if (mode === "webcam") {
        if (source.readyState !== 4 || source.videoWidth === 0) return;
        const scale = Math.min(1, 640 / source.videoWidth);
        width = Math.floor(source.videoWidth * scale);
        height = Math.floor(source.videoHeight * scale);
      } else {
        if (!source.complete || source.naturalWidth === 0) return;
        const scale = Math.min(1, 640 / source.naturalWidth);
        width = Math.floor(source.naturalWidth * scale);
        height = Math.floor(source.naturalHeight * scale);
      }

      const context = canvas.getContext("2d", { willReadFrequently: true });
      canvas.width = width;
      canvas.height = height;
      context.drawImage(source, 0, 0, canvas.width, canvas.height);

      try {
        setScanAttempts((current) => current + 1);
        const frame = context.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(frame.data, frame.width, frame.height, {
          inversionAttempts: "dontInvert"
        });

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
          <h2 className="text-xl font-black">{mode === "esp32" ? "ESP32-CAM Live Stream" : "Laptop Camera Live Stream"}</h2>
          <p className="text-sm text-white/50">{status}</p>
        </div>
        <StatusBadge tone={connected ? "success" : "neutral"}>
          <Radio className="mr-1 h-3.5 w-3.5" />
          {connected ? "Connected" : "Disconnected"}
        </StatusBadge>
      </div>

      <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-black">
        {mode === "webcam" ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="h-full w-full object-contain"
          />
        ) : proxiedStreamUrl ? (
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
        {isScanning && (
          <div className="absolute left-0 top-[5%] h-[2px] w-full bg-mint shadow-glow animate-laser" />
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button
          className="flex-1"
          disabled={(mode === "esp32" && !proxiedStreamUrl) || isScanning || !connected}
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
});

export default StreamScanner;

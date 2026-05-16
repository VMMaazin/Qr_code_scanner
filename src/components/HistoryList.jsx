import { Clock3 } from "lucide-react";
import GlassCard from "./GlassCard.jsx";

const HistoryList = ({ items, onSelect }) => (
  <GlassCard>
    <div className="mb-4 flex items-center gap-2">
      <Clock3 className="h-5 w-5 text-mint" />
      <h2 className="text-lg font-black">Scan History</h2>
    </div>
    {items.length === 0 ? (
      <p className="text-sm text-white/50">Scanned products will appear here.</p>
    ) : (
      <div className="space-y-2">
        {items.map((item) => (
          <button
            key={`${item.productId}-${item.scannedAt}`}
            className="w-full rounded-lg border border-line bg-white/5 p-3 text-left transition hover:bg-white/10"
            onClick={() => onSelect(item.productId)}
          >
            <span className="block text-sm font-bold">{item.productId}</span>
            <span className="text-xs text-white/45">{new Date(item.scannedAt).toLocaleString()}</span>
          </button>
        ))}
      </div>
    )}
  </GlassCard>
);

export default HistoryList;

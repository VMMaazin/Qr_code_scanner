import { CalendarDays, PackageCheck, Tag } from "lucide-react";
import { formatCurrency, getExpiryInfo, getImageUrl } from "../utils/product.js";
import GlassCard from "./GlassCard.jsx";
import StatusBadge from "./StatusBadge.jsx";

const ProductCard = ({ product }) => {
  if (!product) return null;

  const expiry = getExpiryInfo(product.expiry_date || product.expiryDate);
  const inStock = product.stock > 0;
  const pId = product.product_id || product.productId;
  const imgUrl = product.image_url || product.image;

  return (
    <GlassCard className="animate-fadeIn overflow-hidden p-0">
      <div className="grid gap-0 md:grid-cols-[240px_1fr]">
        <div className="aspect-[4/3] bg-white/[0.08] md:aspect-auto">
          {imgUrl ? (
            <img className="h-full w-full object-cover" src={getImageUrl(imgUrl)} alt={product.name} />
          ) : (
            <div className="grid h-full place-items-center text-white/40">No image</div>
          )}
        </div>
        <div className="p-5">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <StatusBadge tone={inStock ? "success" : "danger"}>
              {inStock ? `${product.stock} in stock` : "Out of stock"}
            </StatusBadge>
            <StatusBadge tone={expiry.tone}>{expiry.label}</StatusBadge>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-mint">{pId}</p>
          <h2 className="mt-1 text-3xl font-black">{product.name}</h2>
          <div className="mt-5 grid gap-3 text-sm text-white/75 sm:grid-cols-3">
            <span className="flex items-center gap-2">
              <Tag className="h-4 w-4 text-mint" />
              {formatCurrency(product.price)}
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-amber" />
              {new Date(product.expiry_date || product.expiryDate).toLocaleDateString()}
            </span>
            <span className="flex items-center gap-2">
              <PackageCheck className="h-4 w-4 text-white/50" />
              Created {new Date(product.created_at || product.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default ProductCard;

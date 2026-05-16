export const getImageUrl = (image) => {
  if (!image) return "";
  if (image.startsWith("http")) return image;
  return `${import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"}${image}`;
};

export const getExpiryInfo = (expiryDate) => {
  const expiry = new Date(expiryDate);
  const today = new Date();
  const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return { label: "Expired", tone: "danger" };
  if (diffDays <= 30) return { label: `Expires in ${diffDays} days`, tone: "warning" };
  return { label: "Fresh stock", tone: "success" };
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value || 0);

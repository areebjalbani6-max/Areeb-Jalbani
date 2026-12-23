import { useEffect, useState, type MouseEvent } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Image as ImageIcon,
  Ruler,
  ShoppingBag,
  Star,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  HMA_CONTACT_NUMBER,
  PRODUCTS,
  SUMMER_CATEGORIES,
  WINTER_CATEGORIES,
  type ProductItem,
} from '../data/hmaData';
import { getAverageRating, getStatsForProduct, type ProductStats } from '../utils/productStats';

interface ProductDetailPageProps {
  product: ProductItem;
  stats: ProductStats;
  allStats: Record<string, ProductStats>;
  isOwnerLoggedIn: boolean;
  onBack: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onExploreCategory: (season: ProductItem['season'], category: string) => void;
  onAddToCart: (product: ProductItem, size: string, quantity: number) => void;
  onBuyNow: (product: ProductItem, size: string, quantity: number) => void;
  onRateProduct: (productId: string, stars: number) => void;
}

const TOP_SIZE_CHART_ROWS = [
  { size: 'S', chest: '40"', shoulder: '17.5"', length: '26.5"' },
  { size: 'M', chest: '42"', shoulder: '18.2"', length: '27.5"' },
  { size: 'L', chest: '44"', shoulder: '19.0"', length: '28.5"' },
  { size: 'XL', chest: '46"', shoulder: '19.8"', length: '29.5"' },
];

const BOTTOM_SIZE_CHART_ROWS = [
  { size: '30', waist: '30"', thigh: '23.5"', length: '39.5"' },
  { size: '32', waist: '32"', thigh: '24.5"', length: '40.0"' },
  { size: '34', waist: '34"', thigh: '25.5"', length: '40.5"' },
  { size: '36', waist: '36"', thigh: '26.5"', length: '41.0"' },
  { size: '38', waist: '38"', thigh: '27.5"', length: '41.5"' },
];

export function ProductDetailPage({
  product,
  stats,
  allStats,
  isOwnerLoggedIn,
  onBack,
  onSelectProduct,
  onExploreCategory,
  onAddToCart,
  onBuyNow,
  onRateProduct,
}: ProductDetailPageProps) {
  const soldOutSizes = product.soldOutSizes ?? [];
  const firstInStockSize =
    product.sizes.find((s) => !soldOutSizes.includes(s)) ?? product.sizes[0] ?? 'L';

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(firstInStockSize);
  const [quantity, setQuantity] = useState(1);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number }>({ x: 50, y: 40 });
  const [openAccordion, setOpenAccordion] = useState<'details' | 'care' | 'shipping' | null>(
    'details',
  );

  useEffect(() => {
    const nextSoldOut = product.soldOutSizes ?? [];
    const nextDefault =
      product.sizes.find((s) => !nextSoldOut.includes(s)) ?? product.sizes[0] ?? 'L';
    setSelectedImageIdx(0);
    setSelectedSize(nextDefault);
    setQuantity(1);
    setZoomScale(1);
    setZoomOrigin({ x: 50, y: 40 });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const isSelectedSizeSoldOut = soldOutSizes.includes(selectedSize);
  const activeSlot = product.images[selectedImageIdx] ?? product.images[0];
  const totalPkr = product.pricePkr * quantity;

  const handleSelectSize = (size: string) => {
    setSelectedSize(size);
  };

  const handleSelectImage = (idx: number) => {
    setSelectedImageIdx(idx);
    setZoomScale(1);
  };

  const handlePrevImage = () => {
    setSelectedImageIdx((prev) => (prev - 1 + product.images.length) % product.images.length);
    setZoomScale(1);
  };

  const handleNextImage = () => {
    setSelectedImageIdx((prev) => (prev + 1) % product.images.length);
    setZoomScale(1);
  };

  const updateOriginFromEvent = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  const handleImageClick = (e: MouseEvent<HTMLDivElement>) => {
    updateOriginFromEvent(e);
    setZoomScale((prev) => (prev > 1 ? 1 : 1.85));
  };

  const handleZoomIn = () => {
    setZoomScale((prev) => (prev >= 2.4 ? 2.4 : prev > 1 ? 2.4 : 1.85));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => (prev > 1.85 ? 1.85 : 1));
  };

  return (
    <section className="bg-white border-b border-[#E5E5E5] py-8 md:py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Top Breadcrumb + Back Link (FITTED PDP style) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E5E5E5]">
          <nav aria-label="Breadcrumb" className="text-xs text-[#666666] flex items-center gap-2">
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#111111] transition-colors"
            >
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#111111] transition-colors"
            >
              {product.season}
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#111111] transition-colors"
            >
              {product.category}
            </button>
            <span>/</span>
            <span className="text-[#111111] font-medium">{product.name}</span>
          </nav>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:text-[#666666] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products</span>
          </button>
        </div>

        {/* Main 2-Column FITTED Product Detail Page Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Vertical Thumbnail Rail + Large Product Studio Photo */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* 4 Vertical Thumbnails on Left */}
            <div className="grid grid-cols-4 md:flex md:flex-col gap-3 md:w-20 shrink-0">
              {product.images.map((slot, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={slot.label}
                    type="button"
                    onClick={() => handleSelectImage(idx)}
                    aria-label={`View ${slot.label}`}
                    className={`aspect-[3/4] border overflow-hidden transition-all ${
                      isSelected
                        ? 'border-[#111111] ring-1 ring-[#111111]'
                        : 'border-[#E5E5E5] opacity-70 hover:opacity-100'
                    }`}
                  >
                    {slot.src && (
                      <img
                        src={slot.src}
                        alt={`${product.name} — ${slot.label}`}
                        className="w-full h-full object-cover object-top"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Main Large Product Frame with Interactive Click/Button Zoom */}
            <div className="relative flex-1 aspect-[3/4] bg-[#F5F4F1] border border-[#E5E5E5] overflow-hidden select-none">
              {activeSlot?.src && (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={handleImageClick}
                  onMouseMove={(e) => {
                    if (zoomScale > 1) updateOriginFromEvent(e);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setZoomScale((prev) => (prev > 1 ? 1 : 1.85));
                    }
                  }}
                  aria-label={zoomScale > 1 ? 'Zoom out image' : 'Zoom in image'}
                  className={`w-full h-full overflow-hidden ${
                    zoomScale > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                >
                  <img
                    src={activeSlot.src}
                    alt={`${product.name} — ${activeSlot.label}`}
                    style={{
                      transform: `scale(${zoomScale})`,
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    }}
                    className="w-full h-full object-cover object-top transition-transform duration-200 ease-out"
                  />
                </div>
              )}

              {/* Zoom Controls (Top Right) */}
              <div className="absolute top-3 right-3 z-10 inline-flex items-center border border-[#D4D4D4] bg-white/95 shadow-xs">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoomScale <= 1}
                  aria-label="Zoom out"
                  className="w-9 h-9 flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5] disabled:text-[#BBBBBB] disabled:cursor-not-allowed transition-colors"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="px-2 text-[11px] font-sans tabular-nums font-semibold text-[#111111] border-x border-[#E5E5E5] min-w-[46px] text-center">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoomScale >= 2.4}
                  aria-label="Zoom in"
                  className="w-9 h-9 flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5] disabled:text-[#BBBBBB] disabled:cursor-not-allowed transition-colors"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 border border-[#D4D4D4] text-[#111111] hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 border border-[#D4D4D4] text-[#111111] hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <span className="absolute bottom-3 left-3 z-10 px-2.5 py-1 bg-white/90 border border-[#D4D4D4] text-[11px] font-medium text-[#555555]">
                {zoomScale > 1 ? 'Move cursor to inspect · Click to reset' : 'Click image or + to zoom'}
              </span>

              <span className="absolute bottom-3 right-3 z-10 px-2.5 py-1 bg-white/90 border border-[#D4D4D4] text-[11px] font-sans tabular-nums font-semibold text-[#111111]">
                {selectedImageIdx + 1} / {product.images.length}
              </span>
            </div>
          </div>

          {/* Right: Sticky FITTED-Style Purchase & Specification Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-6">
            {/* Title & Price */}
            <div className="pb-5 border-b border-[#E5E5E5] space-y-2">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#7A6345]">
                HMA CLOTHING
              </p>
              <h1 className="font-sans text-2xl sm:text-3xl font-bold text-[#111111] leading-tight tracking-tight">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-baseline gap-2.5 font-sans tabular-nums">
                  {product.originalPriceFormatted && (
                    <span className="text-base sm:text-lg text-[#888888] line-through">
                      {product.originalPriceFormatted}
                    </span>
                  )}
                  <p className="text-xl sm:text-2xl font-semibold text-[#111111]">
                    {product.priceFormatted}
                  </p>
                  {product.discountLabel && (
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-2 py-0.5">
                      {product.discountLabel}
                    </span>
                  )}
                </div>
                {isSelectedSizeSoldOut ? (
                  <span className="text-xs font-semibold uppercase tracking-wider text-red-600">
                    Sold Out
                  </span>
                ) : (
                  <span className="text-xs font-medium text-emerald-700">In Stock</span>
                )}
              </div>
              <p className="text-xs text-[#666666]">
                Free Delivery on orders over Rs. 5,000/- across Pakistan.
              </p>
            </div>

            {/* Live Views (+ Private Owner Bought) & Rating Summary */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-sans tabular-nums">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E5E5] bg-[#FAFAFA] text-[#111111]">
                  <Eye className="w-3.5 h-3.5 text-[#111111]" />
                  <strong>{stats.views}</strong>
                  <span className="text-[#555555]">{stats.views === 1 ? 'View' : 'Views'}</span>
                </span>
                {isOwnerLoggedIn && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#301A0A]/30 bg-[#FAFAFA] text-[#301A0A]">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <strong>{stats.bought}</strong>
                    <span>Bought</span>
                  </span>
                )}
              </div>

              <div className="inline-flex items-center gap-1.5 text-[#111111]">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const avg = getAverageRating(stats);
                    const filled = star <= Math.round(avg);
                    return (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          filled ? 'fill-[#D97706] text-[#D97706]' : 'text-[#CCCCCC]'
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="font-semibold">{getAverageRating(stats).toFixed(1)}</span>
                <span className="text-[#666666]">
                  ({stats.ratingCount} {stats.ratingCount === 1 ? 'Review' : 'Reviews'})
                </span>
              </div>
            </div>

            {/* Size Selector + Size Chart Toggle */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111111]">
                  Size: <span className="text-[#555555]">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeChartOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] underline underline-offset-4 hover:text-[#666666]"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Chart</span>
                </button>
              </div>

              <div
                className={`grid gap-2.5 ${
                  product.sizes.length >= 5 ? 'grid-cols-5' : 'grid-cols-4'
                }`}
              >
                {product.sizes.map((size) => {
                  const isSoldOut = soldOutSizes.includes(size);
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => handleSelectSize(size)}
                      className={`h-11 border text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : isSoldOut
                            ? 'border-[#E5E5E5] bg-[#FAFAFA] text-[#888888] line-through hover:border-[#111111]'
                            : 'border-[#D4D4D4] bg-white text-[#111111] hover:border-[#111111]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {sizeChartOpen && (
                <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-3.5 text-xs">
                  <p className="font-semibold text-[#111111] mb-2">
                    Garment Measurements (Inches)
                  </p>
                  {product.category === 'Bottoms' ? (
                    <table className="w-full text-left font-sans tabular-nums">
                      <thead>
                        <tr className="border-b border-[#E5E5E5] text-[#666666]">
                          <th className="py-1.5">Size</th>
                          <th className="py-1.5">Waist</th>
                          <th className="py-1.5">Thigh</th>
                          <th className="py-1.5">Length</th>
                        </tr>
                      </thead>
                      <tbody>
                        {BOTTOM_SIZE_CHART_ROWS.map((row) => (
                          <tr key={row.size} className="border-b border-[#EEEEEE] last:border-b-0">
                            <td className="py-1.5 font-semibold text-[#111111]">{row.size}</td>
                            <td className="py-1.5 text-[#555555]">{row.waist}</td>
                            <td className="py-1.5 text-[#555555]">{row.thigh}</td>
                            <td className="py-1.5 text-[#555555]">{row.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <table className="w-full text-left font-sans tabular-nums">
                      <thead>
                        <tr className="border-b border-[#E5E5E5] text-[#666666]">
                          <th className="py-1.5">Size</th>
                          <th className="py-1.5">Chest</th>
                          <th className="py-1.5">Shoulder</th>
                          <th className="py-1.5">Length</th>
                        </tr>
                      </thead>
                      <tbody>
                        {TOP_SIZE_CHART_ROWS.map((row) => (
                          <tr key={row.size} className="border-b border-[#EEEEEE] last:border-b-0">
                            <td className="py-1.5 font-semibold text-[#111111]">{row.size}</td>
                            <td className="py-1.5 text-[#555555]">{row.chest}</td>
                            <td className="py-1.5 text-[#555555]">{row.shoulder}</td>
                            <td className="py-1.5 text-[#555555]">{row.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111111]">
                Quantity
              </span>
              <div className="inline-flex items-center border border-[#D4D4D4] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 text-sm text-[#111111] hover:bg-[#F5F5F5]"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-10 text-center text-xs font-sans tabular-nums font-semibold text-[#111111]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 text-sm text-[#111111] hover:bg-[#F5F5F5]"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* ADD TO CART + BUY IT NOW Buttons (FITTED style, logo chocolate color on Buy It Now) */}
            <div className="space-y-3">
              <button
                type="button"
                disabled={isSelectedSizeSoldOut}
                onClick={() => {
                  if (!isSelectedSizeSoldOut) {
                    onAddToCart(product, selectedSize, quantity);
                  }
                }}
                className={`w-full border py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                  isSelectedSizeSoldOut
                    ? 'border-[#E5E5E5] bg-[#F5F5F5] text-[#999999] cursor-not-allowed'
                    : 'border-[#111111] bg-white text-[#111111] hover:bg-[#F5F5F5]'
                }`}
              >
                {isSelectedSizeSoldOut
                  ? `Sold Out (${selectedSize})`
                  : `Add to Cart · Rs. ${totalPkr.toLocaleString()}`}
              </button>

              <button
                type="button"
                disabled={isSelectedSizeSoldOut}
                onClick={() => {
                  if (!isSelectedSizeSoldOut) {
                    onBuyNow(product, selectedSize, quantity);
                  }
                }}
                className={`w-full py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                  isSelectedSizeSoldOut
                    ? 'bg-[#E5E5E5] text-[#666666] cursor-not-allowed'
                    : 'bg-[#301A0A] text-white hover:bg-[#432610]'
                }`}
              >
                {isSelectedSizeSoldOut ? 'SOLD OUT' : 'Buy It Now'}
              </button>
            </div>

            {/* Customer 5-Star Rating (Click a star to fill and submit rating) */}
            <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]">
                  Rate This Product
                </span>
                <span className="font-sans tabular-nums text-[11px] text-[#666666]">
                  {stats.myRating
                    ? `Your rating: ${stats.myRating} / 5`
                    : 'Tap stars to fill'}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const activeLevel = hoveredStar ?? stats.myRating ?? 0;
                  const isFilled = star <= activeLevel;
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(null)}
                      onClick={() => onRateProduct(product.id, star)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      className="p-1.5 hover:scale-110 transition-transform focus-visible:outline-2 focus-visible:outline-[#111111]"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          isFilled
                            ? 'fill-[#D97706] text-[#D97706]'
                            : 'text-[#CCCCCC] hover:text-[#D97706]'
                        }`}
                      />
                    </button>
                  );
                })}
                {stats.myRating && (
                  <span className="ml-2 text-xs font-medium text-emerald-700">
                    Thank you!
                  </span>
                )}
              </div>
            </div>

            {/* FITTED-Style Expandable Product Accordions */}
            <div className="border-t border-[#E5E5E5] divide-y divide-[#E5E5E5] pt-2">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'details' ? null : 'details'))
                  }
                  className="w-full py-3.5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]"
                >
                  <span>Product Details</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'details' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'details' && (
                  <div className="pb-4 text-xs sm:text-sm text-[#555555] leading-relaxed space-y-2">
                    <p>{product.description}</p>
                    {product.highlights && product.highlights.length > 0 && (
                      <ul className="list-disc pl-5 space-y-1">
                        {product.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion((prev) => (prev === 'care' ? null : 'care'))}
                  className="w-full py-3.5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]"
                >
                  <span>Fabric &amp; Care</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'care' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'care' && (
                  <div className="pb-4 text-xs sm:text-sm text-[#555555] leading-relaxed space-y-1.5">
                    <p>{product.fabric}</p>
                    <p>Gentle cold wash or dry clean only. Do not tumble dry.</p>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'shipping' ? null : 'shipping'))
                  }
                  className="w-full py-3.5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]"
                >
                  <span>Delivery &amp; 7-Day Exchange</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pb-4 text-xs sm:text-sm text-[#555555] leading-relaxed space-y-1.5">
                    <p>
                      Delivered across Pakistan in 2–5 working days. Orders over Rs. 5,000/- qualify
                      for Free Delivery.
                    </p>
                    <p>
                      Easy 7-day exchange accepted on unworn pieces with original tags attached. Support:{' '}
                      <span className="font-sans tabular-nums font-semibold text-[#111111]">
                        {HMA_CONTACT_NUMBER}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <RelatedProductsSection
          currentProduct={product}
          allStats={allStats}
          isOwnerLoggedIn={isOwnerLoggedIn}
          onSelectProduct={onSelectProduct}
          onExploreCategory={onExploreCategory}
        />
      </div>
    </section>
  );
}

interface RelatedProductsSectionProps {
  currentProduct: ProductItem;
  allStats: Record<string, ProductStats>;
  isOwnerLoggedIn: boolean;
  onSelectProduct: (product: ProductItem) => void;
  onExploreCategory: (season: ProductItem['season'], category: string) => void;
}

function RelatedProductsSection({
  currentProduct,
  allStats,
  isOwnerLoggedIn,
  onSelectProduct,
  onExploreCategory,
}: RelatedProductsSectionProps) {
  const otherProducts = PRODUCTS.filter((item) => item.id !== currentProduct.id);
  const sameCategory = otherProducts.filter(
    (item) => item.category === currentProduct.category,
  );
  const sameSeason = otherProducts.filter(
    (item) =>
      item.category !== currentProduct.category && item.season === currentProduct.season,
  );
  const fallbackOthers = otherProducts.filter(
    (item) =>
      item.category !== currentProduct.category && item.season !== currentProduct.season,
  );

  const relatedProducts = [...sameCategory, ...sameSeason, ...fallbackOthers].slice(0, 4);

  const relatedCategorySlots =
    currentProduct.season === 'Summer' ? SUMMER_CATEGORIES : WINTER_CATEGORIES;

  return (
    <div className="mt-16 pt-12 border-t border-[#E5E5E5]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#7A6345] mb-1.5">
            {currentProduct.season} · {currentProduct.category}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
            Related Products
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onExploreCategory(currentProduct.season, currentProduct.category)}
          className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 hover:text-[#666666] transition-colors"
        >
          View All {currentProduct.category}
        </button>
      </div>

      {relatedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((item) => {
            const itemStats = getStatsForProduct(allStats, item.id);
            const leadPhoto = item.images[0]?.src ?? null;

            return (
              <article
                key={item.id}
                className="group flex flex-col border border-[#E5E5E5] bg-white hover:border-[#111111] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="relative aspect-[3/4] w-full bg-[#F5F4F1] border-b border-[#E5E5E5] overflow-hidden flex items-center justify-center"
                >
                  {leadPhoto ? (
                    <img
                      src={leadPhoto}
                      alt={item.name}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="px-6 text-center flex flex-col items-center gap-2">
                      <ImageIcon className="w-6 h-6 text-[#999999]" />
                      <span className="text-xs text-[#666666]">Photo Pending</span>
                    </div>
                  )}
                </button>

                <div className="p-4 flex flex-col gap-2.5 flex-1 justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#666666] mb-1">
                      {item.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="text-left block w-full"
                    >
                      <h3 className="font-sans text-sm font-bold text-[#111111] group-hover:underline underline-offset-4 leading-snug">
                        {item.name}
                      </h3>
                    </button>
                    <div className="flex flex-wrap items-center gap-2 mt-1 font-sans tabular-nums">
                      {item.originalPriceFormatted && (
                        <span className="text-xs text-[#888888] line-through">
                          {item.originalPriceFormatted}
                        </span>
                      )}
                      <span className="text-sm font-semibold text-[#111111]">
                        {item.priceFormatted}
                      </span>
                      {item.discountLabel && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-red-700">
                          {item.discountLabel}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#EEEEEE] flex items-center justify-between text-[11px] font-sans tabular-nums text-[#555555]">
                    <span>
                      <strong className="text-[#111111]">{itemStats.views}</strong>{' '}
                      {itemStats.views === 1 ? 'View' : 'Views'}
                    </span>
                    {isOwnerLoggedIn && (
                      <span className="text-[#301A0A]">
                        <strong>{itemStats.bought}</strong> Bought
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedCategorySlots.map((slot) => (
            <article
              key={slot.id}
              className="border border-[#E5E5E5] bg-[#FAFAFA] p-5 flex flex-col justify-between gap-4 hover:border-[#111111] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#666666] mb-2">
                  <span className="font-sans tabular-nums font-semibold text-[#7A6345]">
                    {slot.index}
                  </span>
                  <span>{slot.subtitle}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#111111] mb-1.5">
                  {slot.title}
                </h3>
                <p className="text-xs text-[#555555] leading-relaxed">{slot.description}</p>
              </div>

              <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between text-xs">
                <span className="text-[#666666]">More pieces coming soon</span>
                <button
                  type="button"
                  onClick={() => onExploreCategory(currentProduct.season, slot.id)}
                  className="font-semibold text-[#111111] hover:text-[#666666]"
                >
                  Browse {slot.title} →
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

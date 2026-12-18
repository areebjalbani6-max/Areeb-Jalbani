import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero, type ShopDepartment } from './components/Hero';
import {
  CollectionPage,
  type CollectionCategoryFilter,
  type CollectionRoute,
} from './components/CollectionPage';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PolicyModal } from './components/PolicyModal';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CheckoutPage, type CheckoutLineItem } from './components/CheckoutPage';
import { OwnerLoginModal } from './components/OwnerLoginModal';
import { SearchModal } from './components/SearchModal';
import { CartDrawer, type CartLineItem } from './components/CartDrawer';
import type { PolicyType, ProductItem } from './data/hmaData';
import {
  getStatsForProduct,
  loadAllProductStats,
  saveAllProductStats,
  type ProductStats,
} from './utils/productStats';

interface CheckoutState {
  items: CheckoutLineItem[];
  source: 'buy-now' | 'cart';
}

export default function App() {
  const [selectedDepartment, setSelectedDepartment] = useState<ShopDepartment>('MEN');
  const [collectionRoute, setCollectionRoute] = useState<CollectionRoute | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [checkoutState, setCheckoutState] = useState<CheckoutState | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [ownerModalOpen, setOwnerModalOpen] = useState(false);
  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState<CartLineItem[]>([]);
  const [productStats, setProductStats] = useState<Record<string, ProductStats>>(() =>
    loadAllProductStats(),
  );

  const handleNavigateHome = () => {
    setCheckoutState(null);
    setActiveProduct(null);
    setCollectionRoute(null);
    setContactOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCollection = (route: CollectionRoute) => {
    if (route.department) {
      setSelectedDepartment(route.department);
    }
    setCheckoutState(null);
    setActiveProduct(null);
    setContactOpen(false);
    setCollectionRoute(route);
  };

  const handleOpenContact = () => {
    setCheckoutState(null);
    setActiveProduct(null);
    setCollectionRoute(null);
    setContactOpen(true);
  };

  const handleViewProduct = (product: ProductItem) => {
    setProductStats((prev) => {
      const current = getStatsForProduct(prev, product.id);
      const updated = {
        ...prev,
        [product.id]: {
          ...current,
          views: current.views + 1,
        },
      };
      saveAllProductStats(updated);
      return updated;
    });
    setCheckoutState(null);
    setContactOpen(false);
    setActiveProduct(product);
  };

  const handleBuyNowCheckout = (product: ProductItem, size: string, quantity: number) => {
    setCheckoutState({
      items: [{ product, size, quantity }],
      source: 'buy-now',
    });
  };

  const handleProceedCartToCheckout = () => {
    if (cartItems.length === 0) return;
    setCartOpen(false);
    setCheckoutState({
      items: cartItems,
      source: 'cart',
    });
  };

  const handleAddToCart = (product: ProductItem, size: string, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size,
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...prev, { product, size, quantity }];
    });
    setCartOpen(true);
  };

  const handleUpdateCartQty = (productId: string, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size)),
    );
  };

  const handleCompleteCheckoutOrder = (
    purchased: Array<{ productId: string; quantity: number }>,
    clearCart: boolean,
  ) => {
    setProductStats((prev) => {
      const next = { ...prev };
      for (const entry of purchased) {
        const current = getStatsForProduct(next, entry.productId);
        next[entry.productId] = {
          ...current,
          bought: current.bought + entry.quantity,
        };
      }
      saveAllProductStats(next);
      return next;
    });
    if (clearCart) {
      setCartItems([]);
    }
  };

  const handleRateProduct = (productId: string, stars: number) => {
    const cleanStars = Math.max(1, Math.min(5, Math.round(stars)));
    setProductStats((prev) => {
      const current = getStatsForProduct(prev, productId);
      const hasRatedBefore =
        typeof current.myRating === 'number' && current.myRating >= 1 && current.myRating <= 5;

      const updated: Record<string, ProductStats> = {
        ...prev,
        [productId]: {
          ...current,
          ratingSum: hasRatedBefore
            ? current.ratingSum - (current.myRating ?? 0) + cleanStars
            : current.ratingSum + cleanStars,
          ratingCount: hasRatedBefore ? current.ratingCount : current.ratingCount + 1,
          myRating: cleanStars,
        },
      };
      saveAllProductStats(updated);
      return updated;
    });
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      {checkoutState ? (
        <CheckoutPage
          items={checkoutState.items}
          source={checkoutState.source}
          onBack={() => setCheckoutState(null)}
          onOpenCart={() => setCartOpen(true)}
          onOpenPolicy={setActivePolicy}
          onCompleteOrder={handleCompleteCheckoutOrder}
          onContinueShopping={handleNavigateHome}
        />
      ) : (
        <>
          <Navbar
            selectedDepartment={selectedDepartment}
            cartCount={totalCartCount}
            isOwnerLoggedIn={isOwnerLoggedIn}
            onSelectDepartment={setSelectedDepartment}
            onOpenCollection={handleOpenCollection}
            onOpenContact={handleOpenContact}
            onOpenPolicy={setActivePolicy}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenCart={() => setCartOpen(true)}
            onOpenOwnerLogin={() => setOwnerModalOpen(true)}
            onNavigateHome={handleNavigateHome}
          />

          <main className="flex-1">
            {activeProduct ? (
              <ProductDetailPage
                product={activeProduct}
                stats={getStatsForProduct(productStats, activeProduct.id)}
                allStats={productStats}
                isOwnerLoggedIn={isOwnerLoggedIn}
                onBack={() => setActiveProduct(null)}
                onSelectProduct={handleViewProduct}
                onExploreCategory={(season, category) => {
                  const categoryFilter = category as CollectionCategoryFilter;
                  handleOpenCollection({
                    season,
                    category: categoryFilter,
                    title: categoryFilter === 'All' ? `${season} Collection` : categoryFilter,
                    subtitle: `${season} Apparel`,
                  });
                }}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNowCheckout}
                onRateProduct={handleRateProduct}
              />
            ) : collectionRoute ? (
              <CollectionPage
                route={collectionRoute}
                isOwnerLoggedIn={isOwnerLoggedIn}
                productStats={productStats}
                onBackHome={handleNavigateHome}
                onViewProduct={handleViewProduct}
              />
            ) : contactOpen ? (
              <ContactSection onBackHome={handleNavigateHome} />
            ) : (
              <Hero
                selectedDepartment={selectedDepartment}
                isOwnerLoggedIn={isOwnerLoggedIn}
                productStats={productStats}
                onViewProduct={handleViewProduct}
                onOpenCollection={handleOpenCollection}
              />
            )}
          </main>

          <Footer
            isOwnerLoggedIn={isOwnerLoggedIn}
            onNavigateHome={handleNavigateHome}
            onOpenCollection={handleOpenCollection}
            onOpenContact={handleOpenContact}
            onOpenPolicy={setActivePolicy}
            onOpenOwnerLogin={() => setOwnerModalOpen(true)}
          />
        </>
      )}

      <PolicyModal
        activePolicy={activePolicy}
        onSelectPolicy={setActivePolicy}
        onClose={() => setActivePolicy(null)}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={handleViewProduct}
        onOpenCollection={handleOpenCollection}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedCartToCheckout}
      />

      <OwnerLoginModal
        open={ownerModalOpen}
        isOwnerLoggedIn={isOwnerLoggedIn}
        productStats={productStats}
        onClose={() => setOwnerModalOpen(false)}
        onLoginSuccess={() => setIsOwnerLoggedIn(true)}
        onLogout={() => setIsOwnerLoggedIn(false)}
      />
    </div>
  );
}

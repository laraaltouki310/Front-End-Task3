import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { initialProducts } from "./data/products";
import Navbar from "./components/Navbar";
import SearchAndFilters from "./components/SearchAndFilters";
import ProductGrid from "./components/ProductGrid";
import CartSidebar from "./components/CartSidebar";
import StatusFooter from "./components/StatusFooter";

function StoreDashboard() {
  const { darkMode } = useTheme();
  const searchBoxRef = useRef(null);

  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cartItems, setCartItems] = useState([]);
  const [apiStatus, setApiStatus] = useState({
    state: "Connecting",
    message: "Syncing inventory...",
  });
  const [lastSynced, setLastSynced] = useState("");

  // useEffect لجلب البيانات ومزامنة حالة الـ API
  useEffect(() => {
    let isMounted = true;

    const syncStoreData = () => {
      setProducts(initialProducts);
      if (isMounted) {
        setApiStatus({
          state: "Connected",
          message: "Syncing inventory...",
        });
        setLastSynced(new Date().toLocaleTimeString());
        searchBoxRef.current?.focusSearch();
      }
    };

    const initialTimer = setTimeout(syncStoreData, 200);
    const intervalId = setInterval(() => {
      if (isMounted) {
        setLastSynced(new Date().toLocaleTimeString());
      }
    }, 15000);

    return () => {
      isMounted = false;
      clearTimeout(initialTimer);
      clearInterval(intervalId);
    };
  }, []);

  // useCallback لتثبيت دالة الإضافة إلى السلة ومنع إعادة إنشائها عند كل render
  const handleAddToCart = useCallback((product) => {
    setCartItems((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  }, []);

  const handleRemoveFromCart = useCallback((productId) => {
    if (productId === null) {
      setCartItems([]);
      return;
    }
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== productId));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedCategory("All");
    requestAnimationFrame(() => {
      searchBoxRef.current?.focusSearch();
    });
  }, []);

  // useMemo لتصفية المنتجات حسب الفئة والبحث
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  // useMemo لحساب إجمالي السلة وعدد العناصر بكفاءة
  const { cartTotal, totalQuantity } = useMemo(() => {
    return cartItems.reduce(
      (acc, item) => {
        acc.cartTotal += item.price * item.quantity;
        acc.totalQuantity += item.quantity;
        return acc;
      },
      { cartTotal: 0, totalQuantity: 0 }
    );
  }, [cartItems]);

  return (
    <div className={`app-shell ${darkMode ? "dark-theme" : "light-theme"}`}>
      <div className="store-window">
        <Navbar />

        <div className="main-layout">
          <div className="catalog-column">
            <SearchAndFilters
              ref={searchBoxRef}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onResetFilters={handleResetFilters}
            />

            <ProductGrid
              products={filteredProducts}
              onAddToCart={handleAddToCart}
            />
          </div>

          <CartSidebar
            cartItems={cartItems}
            cartTotal={cartTotal}
            totalQuantity={totalQuantity}
            onRemoveFromCart={handleRemoveFromCart}
          />
        </div>

        <StatusFooter apiStatus={apiStatus} lastSynced={lastSynced} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <StoreDashboard />
    </ThemeProvider>
  );
}
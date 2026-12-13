import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { categories } from "../data/products";

const SearchAndFilters = forwardRef(function SearchAndFilters(
  {
    searchQuery,
    onSearchChange,
    selectedCategory,
    onSelectCategory,
    onResetFilters,
  },
  ref
) {
  const inputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  // Hook-driven focus: ينفذ التركيز الفعلي على العنصر عبر useRef
  const focusWithHook = () => {
    if (inputRef.current) {
      inputRef.current.focus();
      setIsFocused(true);
    }
  };

  useImperativeHandle(ref, () => ({
    focusSearch: focusWithHook,
  }));

  useEffect(() => {
    const timer = setTimeout(() => {
      focusWithHook();
    }, 100);

    const handleKeyDown = (e) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        focusWithHook();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const hasActiveFilter =
    searchQuery.trim() !== "" || selectedCategory !== "All";

  return (
    <section className="search-filters-box">
      <div className="section-label">Search & Filters</div>

      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          type="text"
          className={`search-input ${isFocused ? "hook-focused" : ""}`}
          placeholder="Search products..."
          value={searchQuery}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => {
              onSearchChange("");
              focusWithHook();
            }}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      <div className="filters-header">
        <span className="filters-label">Filters</span>
        {hasActiveFilter && (
          <button
            type="button"
            className="reset-filters-btn"
            onClick={onResetFilters}
            title="Reset filters"
          >
            ✕
          </button>
        )}
      </div>

      <div className="filters-row">
        <div className="category-pills">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`category-btn ${isActive ? "active" : ""}`}
                onClick={() => onSelectCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="filter-status">
          <span>Filtered by Category</span>
          <span className="accent-tag">{selectedCategory}</span>
        </div>
      </div>
    </section>
  );
});

export default SearchAndFilters;
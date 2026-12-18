import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  Search,
  SlidersHorizontal,
  Sprout,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "../../data/marketplaceData";
import { usePlatform } from "../../context/usePlatform";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import BuyNowModal from "./BuyNowModal";
import SellProduceModal from "./SellProduceModal";
import "./Marketplace.css";

const PAGE_SIZE = 12;

function MarketplaceSection({
  limit,
  showSectionLink = false,
  title = "Agricultural Marketplace",
  subtitle = "Browse seeds, fertilizers, crop protection, farming equipment, fresh produce, and animal husbandry supplies.",
}) {
  const { allProducts } = usePlatform();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeProduct, setActiveProduct] = useState(null);
  const [buyNowProduct, setBuyNowProduct] = useState(null);
  const [isSellOpen, setIsSellOpen] = useState(false);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const min = minPrice !== "" ? Number(minPrice) : null;
    const max = maxPrice !== "" ? Number(maxPrice) : null;

    let list = allProducts.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.seller.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      const matchesMin = min === null || item.price >= min;
      const matchesMax = max === null || item.price <= max;
      return matchesCat && matchesQuery && matchesMin && matchesMax;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "popular") {
      list = [...list].sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0));
    } else if (sortBy === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [allProducts, searchQuery, selectedCategory, minPrice, maxPrice, sortBy]);

  const totalCount = filteredProducts.length;
  const effectivePageSize = limit || PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(totalCount / effectivePageSize));
  const safePage = Math.min(currentPage, totalPages);

  const visibleProducts = useMemo(() => {
    if (limit) return filteredProducts.slice(0, limit);
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, limit, safePage]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("popular");
    setCurrentPage(1);
  };

  return (
    <section className="section section-cream" id="marketplace">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">
              <Sprout size={15} />
              {allProducts.length}+ Agricultural Products
            </span>
            <h2 className="section-title">{title}</h2>
            <p className="section-subtitle">{subtitle}</p>
          </div>

          <div className="marketplace-header-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIsSellOpen(true)}
            >
              <PlusCircle size={17} />
              Sell Your Product
            </button>
            {showSectionLink && (
              <Link to="/marketplace" className="btn btn-secondary">
                Explore All {allProducts.length}+ Items
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>

        <div className="marketplace-toolbar">
          <div className="marketplace-search">
            <div className="input-group">
              <Search size={18} className="input-icon" />
              <input
                type="search"
                className="form-input form-input--with-icon"
                placeholder="Search seeds, fertilizers, tractors, crops, sellers..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Search marketplace products"
              />
            </div>
          </div>

          <div className="marketplace-price-range">
            <input
              type="number"
              min={0}
              className="form-input"
              placeholder="Min ₹"
              value={minPrice}
              onChange={(e) => {
                setMinPrice(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Minimum price"
            />
            <span>to</span>
            <input
              type="number"
              min={0}
              className="form-input"
              placeholder="Max ₹"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Maximum price"
            />
          </div>

          <div className="marketplace-sort">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <select
              className="form-select"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Sort products"
            >
              <option value="popular">Sort: Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div className="category-pills" role="tablist" aria-label="Product categories">
          {PRODUCT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`category-pill ${
                selectedCategory === category ? "category-pill--active" : ""
              }`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {!limit && totalCount > 0 && (
          <div className="marketplace-results-bar">
            <span>
              Showing{" "}
              <strong>
                {(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, totalCount)}
              </strong>{" "}
              of <strong>{totalCount}</strong> products
            </span>
            {(searchQuery || selectedCategory !== "All" || minPrice || maxPrice) && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={resetFilters}>
                Clear All Filters
              </button>
            )}
          </div>
        )}

        {visibleProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">
              <Sprout size={26} />
            </div>
            <h3 className="empty-state__title">No matching products found</h3>
            <p className="empty-state__desc">
              Try adjusting your search query, price range, or category filter.
            </p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="marketplace-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={setActiveProduct}
                onBuyNow={setBuyNowProduct}
              />
            ))}
          </div>
        )}

        {!limit && totalPages > 1 && (
          <nav className="pagination-bar" aria-label="Marketplace Pagination">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft size={16} />
              Prev
            </button>

            <div className="pagination-pages">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  className={`pagination-num ${
                    pageNum === safePage ? "pagination-num--active" : ""
                  }`}
                  onClick={() => setCurrentPage(pageNum)}
                  aria-current={pageNum === safePage ? "page" : undefined}
                >
                  {pageNum}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
              <ChevronRight size={16} />
            </button>
          </nav>
        )}
      </div>

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onBuyNow={setBuyNowProduct}
      />

      <BuyNowModal
        product={buyNowProduct}
        onClose={() => setBuyNowProduct(null)}
      />

      <SellProduceModal
        isOpen={isSellOpen}
        onClose={() => setIsSellOpen(false)}
      />
    </section>
  );
}

export default MarketplaceSection;

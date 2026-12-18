import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  Search,
  SlidersHorizontal,
  Tractor,
} from "lucide-react";
import { BILLING_UNITS, SERVICE_CATEGORIES } from "../../data/servicesData";
import { usePlatform } from "../../context/usePlatform";
import ServiceCard from "./ServiceCard";
import BookingModal from "./BookingModal";
import "./Services.css";

const PAGE_SIZE = 9;

function ServicesSection({
  limit,
  showSectionLink = false,
  enableFilter = false,
}) {
  const { allServices } = usePlatform();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedMachinery, setSelectedMachinery] = useState("All");
  const [selectedUnit, setSelectedUnit] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState("popular");
  const [currentPage, setCurrentPage] = useState(1);
  const [bookingService, setBookingService] = useState(null);

  const locations = useMemo(() => {
    return ["All", ...Array.from(new Set(allServices.map((s) => s.location))).sort()];
  }, [allServices]);

  const machineryTypes = useMemo(() => {
    return ["All", ...Array.from(new Set(allServices.map((s) => s.machineryType))).sort()];
  }, [allServices]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const min = minPrice !== "" ? Number(minPrice) : null;
    const max = maxPrice !== "" ? Number(maxPrice) : null;

    let list = allServices.filter((s) => {
      const matchCat = activeCategory === "All" || s.category === activeCategory;
      const matchLoc = selectedLocation === "All" || s.location === selectedLocation;
      const matchMach =
        selectedMachinery === "All" || s.machineryType === selectedMachinery;
      const matchUnit = selectedUnit === "All" || s.billingUnit === selectedUnit;
      const matchAvail = !availableOnly || s.availability === "Available";
      const matchMin = min === null || s.price >= min;
      const matchMax = max === null || s.price <= max;
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.providerName.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q) ||
        s.machineryType.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return (
        matchCat &&
        matchLoc &&
        matchMach &&
        matchUnit &&
        matchAvail &&
        matchMin &&
        matchMax &&
        matchQuery
      );
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "nearest") {
      list = [...list].sort((a, b) => (a.distanceKm || 999) - (b.distanceKm || 999));
    } else {
      list = [...list].sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0));
    }

    return list;
  }, [
    allServices,
    searchQuery,
    activeCategory,
    selectedLocation,
    selectedMachinery,
    selectedUnit,
    availableOnly,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  const totalCount = filteredServices.length;
  const pageSize = limit || PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const visibleServices = useMemo(() => {
    if (limit) return filteredServices.slice(0, limit);
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredServices.slice(start, start + PAGE_SIZE);
  }, [filteredServices, limit, safePage]);

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setSelectedLocation("All");
    setSelectedMachinery("All");
    setSelectedUnit("All");
    setMinPrice("");
    setMaxPrice("");
    setAvailableOnly(false);
    setSortBy("popular");
    setCurrentPage(1);
  };

  return (
    <section className="section section-white" id="services">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">
              <Tractor size={15} />
              {allServices.length}+ Machinery &amp; Farm Services
            </span>
            <h2 className="section-title">Agricultural Services &amp; Machinery Rental</h2>
            <p className="section-subtitle">
              Compare hourly machinery rates, irrigation setup, land preparation,
              harvesting, transport, and agronomy support from local providers.
            </p>
          </div>

          <div className="marketplace-header-actions">
            <Link to="/provider-portal" className="btn btn-primary">
              <PlusCircle size={17} />
              Register Service / Machinery
            </Link>
            {showSectionLink && (
              <Link to="/services" className="btn btn-secondary">
                All {allServices.length}+ Services
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>

        <div className="category-pills" role="tablist" aria-label="Service categories">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`category-pill ${
                activeCategory === cat ? "category-pill--active" : ""
              }`}
              onClick={() => {
                setActiveCategory(cat);
                setCurrentPage(1);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {enableFilter && (
          <div className="services-filter-panel">
            <div className="services-filter-row">
              <div className="input-group">
                <Search size={18} className="input-icon" />
                <input
                  type="search"
                  className="form-input form-input--with-icon"
                  placeholder="Search tractor, rotavator, drone spraying, location..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  aria-label="Search agricultural services"
                />
              </div>

              <select
                className="form-select"
                value={selectedLocation}
                onChange={(e) => {
                  setSelectedLocation(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Filter by location"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc === "All" ? "All Locations" : loc}
                  </option>
                ))}
              </select>

              <select
                className="form-select"
                value={selectedMachinery}
                onChange={(e) => {
                  setSelectedMachinery(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Filter by machinery type"
              >
                {machineryTypes.map((m) => (
                  <option key={m} value={m}>
                    {m === "All" ? "All Machinery Types" : m}
                  </option>
                ))}
              </select>

              <select
                className="form-select"
                value={selectedUnit}
                onChange={(e) => {
                  setSelectedUnit(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Filter by pricing unit"
              >
                {BILLING_UNITS.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit === "All" ? "All Pricing Units" : `Per ${unit}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="services-filter-row services-filter-row--bottom">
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
                  aria-label="Minimum service price"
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
                  aria-label="Maximum service price"
                />
              </div>

              <label className="services-avail-check">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(e) => {
                    setAvailableOnly(e.target.checked);
                    setCurrentPage(1);
                  }}
                />
                <span>Available services only</span>
              </label>

              <div className="marketplace-sort">
                <SlidersHorizontal size={16} aria-hidden="true" />
                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  aria-label="Sort services"
                >
                  <option value="popular">Sort: Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="nearest">Nearest Providers</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {!limit && totalCount > 0 && (
          <div className="marketplace-results-bar">
            <span>
              Showing{" "}
              <strong>
                {(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, totalCount)}
              </strong>{" "}
              of <strong>{totalCount}</strong> services
            </span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        )}

        {visibleServices.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">
              <Tractor size={26} />
            </div>
            <h3 className="empty-state__title">No matching services found</h3>
            <p className="empty-state__desc">
              Try broadening your location, price range, or machinery filter.
            </p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={resetFilters}>
              Show All Services
            </button>
          </div>
        ) : (
          <div className="services-grid">
            {visibleServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onBookNow={setBookingService}
              />
            ))}
          </div>
        )}

        {!limit && totalPages > 1 && (
          <nav className="pagination-bar" aria-label="Services Pagination">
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

      {bookingService && (
        <BookingModal
          key={bookingService.id}
          service={bookingService}
          onClose={() => setBookingService(null)}
        />
      )}
    </section>
  );
}

export default ServicesSection;

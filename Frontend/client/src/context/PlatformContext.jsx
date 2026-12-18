import { useEffect, useMemo, useState } from "react";
import { MARKETPLACE_PRODUCTS } from "../data/marketplaceData";
import { AGRICULTURAL_SERVICES } from "../data/servicesData";
import { PlatformContext } from "./usePlatform";
import { useCart } from "./useCart";

const STORAGE_KEY = "agriconnect_platform_v1";

const INITIAL_DEMO_BOOKINGS = [
  {
    id: "bk-101",
    serviceId: "svc-1",
    serviceName: "Tractor Rental",
    category: "Tractor and Machinery Rental",
    machineryType: "Tractor",
    providerName: "GreenValley Farm",
    providerLocation: "Nashik, Maharashtra",
    bookingDate: "2026-12-15",
    startTime: "08:00",
    duration: 5,
    billingUnit: "hour",
    unitPrice: 700,
    baseCost: 3500,
    transportCharge: 300,
    totalEstimate: 3800,
    farmLocation: "Plot 14, Sinnar Road, Nashik",
    farmerName: "Kisan Demo User",
    status: "Pending",
    createdAt: "2026-12-11T08:00:00Z",
  },
  {
    id: "bk-102",
    serviceId: "svc-3",
    serviceName: "Rotavator Rental",
    category: "Tractor and Machinery Rental",
    machineryType: "Rotavator",
    providerName: "Orchard Ridge Farms",
    providerLocation: "Shimla, Himachal Pradesh",
    bookingDate: "2026-12-18",
    startTime: "07:30",
    duration: 3,
    billingUnit: "hour",
    unitPrice: 900,
    baseCost: 2700,
    transportCharge: 250,
    totalEstimate: 2950,
    farmLocation: "Sector 4 Terrace Field, Solan",
    farmerName: "Kisan Demo User",
    status: "Accepted",
    createdAt: "2026-12-10T10:30:00Z",
  },
];

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        wishlistIds: Array.isArray(parsed.wishlistIds) ? parsed.wishlistIds : [],
        customProducts: Array.isArray(parsed.customProducts) ? parsed.customProducts : [],
        customServices: Array.isArray(parsed.customServices) ? parsed.customServices : [],
        serviceOverrides: parsed.serviceOverrides || {},
        bookings: Array.isArray(parsed.bookings) ? parsed.bookings : INITIAL_DEMO_BOOKINGS,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    wishlistIds: ["prod-1", "prod-45"],
    customProducts: [],
    customServices: [],
    serviceOverrides: {},
    bookings: INITIAL_DEMO_BOOKINGS,
  };
}

function sendBrowserNotification(title, body) {
  if (typeof window === "undefined" || !("Notification" in window)) return;
  if (Notification.permission === "granted") {
    new Notification(title, { body });
  } else if (Notification.permission === "default") {
    Notification.requestPermission().then((perm) => {
      if (perm === "granted") {
        new Notification(title, { body });
      }
    }).catch(() => {});
  }
}

export function PlatformProvider({ children }) {
  const { showToast } = useCart();
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const allProducts = useMemo(() => {
    return [...state.customProducts, ...MARKETPLACE_PRODUCTS];
  }, [state.customProducts]);

  const allServices = useMemo(() => {
    const base = AGRICULTURAL_SERVICES.map((svc) =>
      state.serviceOverrides[svc.id]
        ? { ...svc, ...state.serviceOverrides[svc.id] }
        : svc
    );
    const custom = state.customServices.map((svc) =>
      state.serviceOverrides[svc.id]
        ? { ...svc, ...state.serviceOverrides[svc.id] }
        : svc
    );
    return [...custom, ...base];
  }, [state.customServices, state.serviceOverrides]);

  const toggleWishlist = (product) => {
    setState((prev) => {
      const exists = prev.wishlistIds.includes(product.id);
      const nextIds = exists
        ? prev.wishlistIds.filter((id) => id !== product.id)
        : [product.id, ...prev.wishlistIds];
      showToast(
        exists
          ? `Removed "${product.name}" from Wishlist`
          : `Saved "${product.name}" to Wishlist`
      );
      return { ...prev, wishlistIds: nextIds };
    });
  };

  const isWishlisted = (productId) => state.wishlistIds.includes(productId);

  const wishlistProducts = useMemo(() => {
    const idSet = new Set(state.wishlistIds);
    return allProducts.filter((p) => idSet.has(p.id));
  }, [allProducts, state.wishlistIds]);

  const addProductListing = (newProduct) => {
    const created = {
      ...newProduct,
      id: `prod-custom-${Date.now()}`,
      popularityScore: 95,
      reviewCount: 0,
      rating: null,
      reviews: [],
      stockStatus: Number(newProduct.stock) <= 10 ? "Low Stock" : "In Stock",
      featured: true,
    };
    setState((prev) => ({
      ...prev,
      customProducts: [created, ...prev.customProducts],
    }));
    showToast(`Listed "${created.name}" on AgriConnect Marketplace`);
    return created;
  };

  const addServiceListing = (newService) => {
    const created = {
      ...newService,
      id: `svc-custom-${Date.now()}`,
      popularityScore: 92,
      distanceKm: 5,
      isCustomProvider: true,
      highlights: [
        `Configurable rate: ₹${Number(newService.price).toLocaleString("en-IN")}/${newService.billingUnit}`,
        `Minimum booking: ${newService.minDuration} ${newService.billingUnit}${Number(newService.minDuration) > 1 ? "s" : ""}`,
        Number(newService.transportCharge) > 0
          ? `Additional transport charge: ₹${newService.transportCharge}`
          : "No extra farm-gate dispatch surcharge",
      ],
    };
    setState((prev) => ({
      ...prev,
      customServices: [created, ...prev.customServices],
    }));
    showToast(`Published service "${created.name}"`);
    return created;
  };

  const updateServiceListing = (serviceId, updates) => {
    setState((prev) => ({
      ...prev,
      serviceOverrides: {
        ...prev.serviceOverrides,
        [serviceId]: {
          ...(prev.serviceOverrides[serviceId] || {}),
          ...updates,
        },
      },
    }));
    showToast("Updated service configuration");
  };

  const toggleServiceAvailability = (serviceId, currentStatus) => {
    const nextStatus = currentStatus === "Available" ? "Busy" : "Available";
    updateServiceListing(serviceId, { availability: nextStatus });
  };

  const createBooking = (bookingInput) => {
    const booking = {
      ...bookingInput,
      id: `bk-${Date.now().toString().slice(-6)}`,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      bookings: [booking, ...prev.bookings],
    }));
    showToast(`Booking confirmed (#${booking.id}) — Status: Pending`);
    sendBrowserNotification(
      "AgriConnect Booking Confirmed",
      `${booking.serviceName} booked for ${booking.bookingDate} (${booking.duration} ${booking.billingUnit}s). Total: ₹${booking.totalEstimate.toLocaleString("en-IN")}.`
    );
    return booking;
  };

  const updateBookingStatus = (bookingId, status) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((bk) =>
        bk.id === bookingId ? { ...bk, status } : bk
      ),
    }));
    showToast(`Booking #${bookingId} marked as ${status}`);
  };

  return (
    <PlatformContext.Provider
      value={{
        allProducts,
        allServices,
        wishlistIds: state.wishlistIds,
        wishlistProducts,
        toggleWishlist,
        isWishlisted,
        addProductListing,
        addServiceListing,
        updateServiceListing,
        toggleServiceAvailability,
        bookings: state.bookings,
        createBooking,
        updateBookingStatus,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

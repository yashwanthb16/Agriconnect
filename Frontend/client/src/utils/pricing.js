/**
 * Reusable booking pricing calculator for AgriConnect machinery and services.
 * Keeps billing calculation independent of UI card components.
 */
export function calculateBookingBreakdown({
  unitPrice = 0,
  duration = 1,
  minDuration = 1,
  transportCharge = 0,
  billingUnit = "hour",
}) {
  const safeUnitPrice = Math.max(0, Number(unitPrice) || 0);
  const safeMinDuration = Math.max(1, Number(minDuration) || 1);
  const parsedDuration = Number(duration);
  const validDuration = Number.isFinite(parsedDuration)
    ? Math.max(safeMinDuration, parsedDuration)
    : safeMinDuration;

  const baseCost = safeUnitPrice * validDuration;
  const safeTransport = Math.max(0, Number(transportCharge) || 0);
  const totalEstimate = baseCost + safeTransport;

  return {
    unitPrice: safeUnitPrice,
    duration: validDuration,
    minDuration: safeMinDuration,
    billingUnit,
    baseCost,
    transportCharge: safeTransport,
    totalEstimate,
  };
}

export function formatINR(amount) {
  return `\u20B9${Number(amount || 0).toLocaleString("en-IN")}`;
}

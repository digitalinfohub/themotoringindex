import { reviews as rawReviews } from "@/content/generated/reviews";
import type { Review, ScoreKey } from "@/lib/content/types";
import { getVehicle } from "@/lib/vehicles";

const byNewest = (a: Review, b: Review) =>
  new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();

export const reviews: Review[] = [...rawReviews].sort(byNewest);

export const getReview = (slug: string) =>
  reviews.find((review) => review.slug === slug);

export const getReviewForVehicle = (vehicleId: string) =>
  reviews.find((review) => review.vehicleId === vehicleId);

export const scoreLabels: { key: ScoreKey; label: string }[] = [
  { key: "design", label: "Exterior design" },
  { key: "interior", label: "Interior quality" },
  { key: "comfort", label: "Comfort" },
  { key: "driving", label: "Driving experience" },
  { key: "performance", label: "Performance" },
  { key: "technology", label: "Technology" },
  { key: "practicality", label: "Practicality" },
  { key: "safety", label: "Safety" },
  { key: "runningCosts", label: "Running costs" },
  { key: "value", label: "Value for money" },
];

export const averageScore = (review: Review) => {
  const values = scoreLabels.map(({ key }) => review.scores[key]);
  return values.reduce((sum, value) => sum + value, 0) / values.length;
};

export const verdictLabel = (score: number) => {
  if (score >= 9) return "Exceptional";
  if (score >= 8) return "Highly recommended";
  if (score >= 7) return "Recommended";
  if (score >= 6) return "Worth considering";
  if (score >= 5) return "Compromises";
  return "Hard to recommend";
};

export const reviewVehicle = (review: Review) => getVehicle(review.vehicleId);

export const relatedReviews = (review: Review, limit = 3) => {
  const vehicle = reviewVehicle(review);
  const pool = reviews.filter((item) => item.slug !== review.slug);
  const scored = pool.map((item) => {
    const other = reviewVehicle(item);
    let score = 0;
    if (vehicle && other) {
      if (other.bodyType === vehicle.bodyType) score += 3;
      if (other.fuelType === vehicle.fuelType) score += 2;
      if (Math.abs(other.priceFrom - vehicle.priceFrom) < 8000) score += 2;
      if (other.size === vehicle.size) score += 1;
    }
    return { item, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
};

export const reviewsByManufacturer = (manufacturer: string) =>
  reviews.filter((review) => {
    const vehicle = reviewVehicle(review);
    return vehicle?.manufacturer === manufacturer;
  });

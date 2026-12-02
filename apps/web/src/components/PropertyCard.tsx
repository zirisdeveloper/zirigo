"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star, MapPin, Heart, Scale, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { Property } from "../lib/types";
import { formatCurrency } from "../lib/data";
import {
  useI18n,
  localizeProperty,
  translatePropertyType,
  translateAmenity,
} from "../lib/i18n";
import styles from "./PropertyCard.module.css";

interface PropertyCardProps {
  property: Property;
  currency: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
  onOpenBookingModal: (property: Property) => void;
}

export function PropertyCard({
  property,
  currency,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  onOpenBookingModal,
}: PropertyCardProps) {
  const router = useRouter();
  const { t, ext, language, isRTL } = useI18n();
  const localized = localizeProperty(property, language);
  const sortedRates = [...property.rates].sort((a, b) => a.pricePerNight - b.pricePerNight);
  const bestRate = sortedRates[0];
  const highestRate = sortedRates[sortedRates.length - 1];
  const savings = highestRate.pricePerNight - bestRate.pricePerNight;

  const [imgSrc, setImgSrc] = useState<string>(property.featuredImage);

  useEffect(() => {
    setImgSrc(property.featuredImage);
  }, [property.featuredImage]);

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If the click originated from an interactive element (button or link), let it handle its own event
    const target = e.target as HTMLElement | null;
    if (target?.closest("button") || target?.closest("a")) {
      return;
    }
    if (e.metaKey || e.ctrlKey) {
      window.open(`/properties/${property.slug}`, "_blank");
    } else {
      router.push(`/properties/${property.slug}`);
    }
  };

  return (
    <div
      className={styles.card}
      onClick={handleCardClick}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" && e.target === e.currentTarget) {
          router.push(`/properties/${property.slug}`);
        }
      }}
      aria-label={localized.title}
    >
      {/* Image Thumbnail Container */}
      <div className={styles.imageContainer}>
        <img
          src={imgSrc}
          alt={localized.title}
          className={styles.image}
          loading="lazy"
          onError={() => {
            const fallback =
              property.type === "complex"
                ? "/images/categories/complexes.svg"
                : `/images/categories/${property.type}s.jpg`;
            setImgSrc(fallback);
          }}
        />

        {/* Top Badges */}
        <div className={styles.topBadges}>
          <span className={`badge badge-type ${styles.typeBadge}`}>
            {translatePropertyType(property.type, language)}
          </span>
          {property.isFeatured && (
            <span className={`badge badge-featured`}>
              <Sparkles size={12} />
              {t.featured}
            </span>
          )}
        </div>

        {/* Favorite & Compare Quick Actions */}
        <div className={styles.floatingActions}>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleFavorite(property.id);
            }}
            className={`${styles.iconBtn} ${isFavorite ? styles.favorited : ""}`}
            title={isFavorite ? t.removeFromWishlist : t.addToWishlist}
            aria-label="Wishlist toggle"
          >
            <Heart size={16} fill={isFavorite ? "#ef4444" : "none"} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleCompare(property.id);
            }}
            className={`${styles.iconBtn} ${isCompared ? styles.compared : ""}`}
            title={isCompared ? t.removeFromCompare : t.addToCompare}
            aria-label="Compare toggle"
          >
            <Scale size={16} />
          </button>
        </div>

        {/* Rating Overlay */}
        <div className={styles.ratingOverlay}>
          <Star size={13} className={styles.starIcon} />
          <span className={styles.ratingScore}>{property.rating.toFixed(2)}</span>
          <span className={styles.reviewCount}>({property.reviewCount} {t.reviews})</span>
        </div>
      </div>

      {/* Card Content */}
      <div className={styles.content}>
        {/* Location */}
        <div className={styles.locationRow}>
          <MapPin size={14} className={styles.locationIcon} />
          <span>
            {localized.city}, {localized.country}
          </span>
        </div>

        {/* Title */}
        <Link href={`/properties/${property.slug}`} className={styles.titleLink}>
          <h3 className={styles.title}>{localized.title}</h3>
        </Link>

        {/* Key Amenities */}
        <div className={styles.amenitiesRow}>
          {property.amenities.slice(0, 3).map((a) => (
            <span key={a} className={styles.amenityChip}>
              {translateAmenity(a, language)}
            </span>
          ))}
          {property.amenities.length > 3 && (
            <span className={styles.amenityMore}>+{property.amenities.length - 3}</span>
          )}
        </div>

        {/* Live Comparison Price Strip */}
        <div className={styles.comparisonStrip}>
          <div className={styles.priceContainer}>
            <span className={styles.priceLabel}>{t.bestRateAvailable}</span>
            <div className={styles.priceValueRow}>
              <span className={styles.priceValue}>
                {formatCurrency(bestRate.pricePerNight, currency)}
              </span>
              <span className={styles.priceNight}>{t.night}</span>
            </div>
            {savings > 0 && (
              <div className={styles.savingsTag}>
                {t.saveVs} {formatCurrency(savings, currency)} {ext.versus} {highestRate.platformName}
              </div>
            )}
          </div>

          <div className={styles.providerBadge}>
            <ShieldCheck size={14} className={styles.providerCheck} />
            <span>{bestRate.platformName}</span>
          </div>
        </div>

        {/* Action Button Row */}
        <div className={styles.cardActions}>
          <Link
            href={`/properties/${property.slug}`}
            onClick={(e) => e.stopPropagation()}
            className={`btn btn-secondary ${styles.detailsBtn}`}
          >
            <span>{t.compareRates}</span>
            <ArrowRight size={14} className={isRTL ? "rtl-flip" : ""} />
          </Link>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenBookingModal(property);
            }}
            className={`btn btn-primary ${styles.bookBtn}`}
          >
            <span>{t.instantBook}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

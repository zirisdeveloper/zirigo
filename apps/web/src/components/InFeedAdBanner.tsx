"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Tag, ChevronLeft, ChevronRight } from "lucide-react";
import { AdBanner } from "../lib/types";
import { useI18n } from "../lib/i18n";
import styles from "./InFeedAdBanner.module.css";

const DEFAULT_IN_FEED_ADS: AdBanner[] = [
  {
    id: "ad-infeed-1",
    placement: "main",
    brandName: "Zirigo Direct",
    badgeText: {
      fr: "Sponsorisé · Offre Exclusive",
      en: "Sponsored · Exclusive Deal",
      ar: "إعلان ممول · عرض حصري",
    },
    title: {
      fr: "Réservez en direct sans commission cachée",
      en: "Book direct with zero hidden commission",
      ar: "احجز مباشرة بدون أي عمولات خفية",
    },
    subtitle: {
      fr: "Comparez les prix Booking & Airbnb, économisez jusqu'à 25% avec nos partenaires vérifiés.",
      en: "Compare Booking & Airbnb rates, save up to 25% with verified hosts.",
      ar: "قارن أسعار بوكينج واير بي ان بي ووفر حتى 25% مع شركائنا الموثوقين.",
    },
    ctaText: {
      fr: "Découvrir l'offre",
      en: "Discover Offer",
      ar: "اكتشف العرض",
    },
    contactOrPromo: "CODE : ZIRIGO25",
    imageUrl: "/images/ads/ad-villa-escape.jpg",
    targetUrl: "/?type=villa#catalog",
    filterType: "villa",
    accentColor: "#0d9488",
    isFullArtwork: false,
    isActive: true,
    order: 1,
    createdAt: "2026-06-01T10:00:00Z",
  },
  {
    id: "ad-infeed-2",
    placement: "main",
    brandName: "Hôtels & Spas Zirigo",
    badgeText: {
      fr: "Partenaire Vérifié",
      en: "Verified Partner",
      ar: "شريك موثوق",
    },
    title: {
      fr: "Escapades bien-être & Hôtels d'exception",
      en: "Wellness Getaways & Exceptional Hotels",
      ar: "إقامات استجمام وفنادق استثنائية",
    },
    subtitle: {
      fr: "Piscines à débordement, petits-déjeuners inclus et annulation sans frais.",
      en: "Infinity pools, breakfast included and free cancellation.",
      ar: "مسابح بانورامية، إفطار مشمول وإلغاء مجاني بدون رسوم.",
    },
    ctaText: {
      fr: "Explorer les Hôtels",
      en: "Explore Hotels",
      ar: "استكشف الفنادق",
    },
    contactOrPromo: "0550 77 48 55",
    imageUrl: "/images/ads/ad-hotel-escapes.jpg",
    targetUrl: "/?type=hotel#catalog",
    filterType: "hotel",
    accentColor: "#f59e0b",
    isFullArtwork: false,
    isActive: true,
    order: 2,
    createdAt: "2026-06-01T10:00:00Z",
  },
];

interface InFeedAdBannerProps {
  currentCategory?: string;
  className?: string;
}

export function InFeedAdBanner({ currentCategory, className }: InFeedAdBannerProps) {
  const { language } = useI18n();
  const [ads, setAds] = useState<AdBanner[]>(DEFAULT_IN_FEED_ADS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/ads", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const activeAds = data.filter((a: AdBanner) => a.isActive);
          if (activeAds.length > 0) {
            setAds(activeAds);
          }
        }
      })
      .catch((err) => {
        if (err?.name === "AbortError") return;
        // keep fallback quietly
      });

    return () => {
      controller.abort();
    };
  }, []);

  // Filter or prioritize ads matching currentCategory if applicable
  const availableAds = React.useMemo(() => {
    if (!currentCategory || currentCategory === "all") return ads;
    const matching = ads.filter(
      (a) => a.filterType === currentCategory || !a.filterType || a.filterType === "all"
    );
    return matching.length > 0 ? matching : ads;
  }, [ads, currentCategory]);

  // Rotate banner every 7 seconds when not hovered and multiple ads exist
  useEffect(() => {
    if (availableAds.length <= 1 || isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % availableAds.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [availableAds.length, isHovered]);

  const activeAd = availableAds[currentIndex % Math.max(availableAds.length, 1)] || ads[0];
  if (!activeAd) return null;

  const badgeText =
    activeAd.badgeText?.[language] || activeAd.badgeText?.fr || "Sponsorisé";
  const titleText =
    activeAd.title?.[language] || activeAd.title?.fr || activeAd.brandName;
  const subtitleText =
    activeAd.subtitle?.[language] || activeAd.subtitle?.fr || "";
  const ctaText =
    activeAd.ctaText?.[language] || activeAd.ctaText?.fr || "Voir l'offre";

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + availableAds.length) % availableAds.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % availableAds.length);
  };

  return (
    <div
      className={`${styles.inFeedBannerContainer} ${className || ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
      aria-label="Publicité partenaire"
    >
      <Link
        href={activeAd.targetUrl || "#"}
        className={styles.bannerCard}
        title={titleText}
      >
        {/* Left Thumbnail */}
        <div className={styles.imageWrapper}>
          {activeAd.imageUrl ? (
            <img
              src={activeAd.imageUrl}
              alt={activeAd.brandName}
              className={styles.bannerImage}
              loading="lazy"
            />
          ) : (
            <div className={styles.iconFallback}>
              <Sparkles size={24} />
            </div>
          )}
        </div>

        {/* Center Content */}
        <div className={styles.contentArea}>
          <div className={styles.topRow}>
            <span className={styles.sponsorBadge}>
              <Sparkles size={11} />
              {badgeText}
            </span>
            <span className={styles.brandLabel}>{activeAd.brandName}</span>
            {activeAd.contactOrPromo && (
              <span className={styles.promoTag}>
                <Tag size={11} />
                {activeAd.contactOrPromo}
              </span>
            )}
          </div>

          <h4 className={styles.bannerTitle}>{titleText}</h4>

          {subtitleText && (
            <p className={styles.bannerSubtitle}>{subtitleText}</p>
          )}
        </div>

        {/* Right CTA */}
        <div className={styles.actionArea}>
          <div
            className={styles.ctaBtn}
            style={
              activeAd.accentColor
                ? { backgroundColor: activeAd.accentColor }
                : undefined
            }
          >
            <span>{ctaText}</span>
            <ArrowRight size={14} />
          </div>

          {availableAds.length > 1 && (
            <div className={styles.navArrows} onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className={styles.arrowBtn}
                onClick={handlePrev}
                aria-label="Annonce précédente"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                className={styles.arrowBtn}
                onClick={handleNext}
                aria-label="Annonce suivante"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}


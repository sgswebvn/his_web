"use client";

import React, { useState, useEffect, useRef } from "react";
import { HERITAGE_SITES, HeritageSite } from "@/data/heritageData";
import { ChevronLeft, ChevronRight, MapPin, Clock, ArrowRight } from "lucide-react";

interface SeasonalMonumentsSectionProps {
  onSelectSite: (site: HeritageSite) => void;
}

interface SeasonData {
  id: string;
  seasonKey: "xuan" | "ha" | "thu" | "dong";
  shortLabel: string;
  seasonName: string;
  seasonSlogan: string;
  siteId: string;
  swatchColor: string;
  accentColor: string;
  backgroundGradient: string;
  features: string[];
  poeticVerse: string;
}

/**
 * Bảng màu theo Brand Guideline — Di Sản Văn Hóa Huế:
 * - #60276F : Tím Cố Đô (Chủ đạo)
 * - #C16BA3 : Hồng Tím Sen
 * - #FECCB9 : Hồng Đào Phấn
 * - #E99F24 : Vàng Hoàng Kim
 * - #83291A : Đỏ Son Cung Đình
 */
const SEASONS: SeasonData[] = [
  {
    id: "xuan",
    seasonKey: "xuan",
    shortLabel: "Xuân",
    seasonName: "Mùa Xuân",
    seasonSlogan: "Sắc Xuân Hoàng Cung — Đại Nội Uy Nghiêm",
    siteId: "dai-noi",
    swatchColor: "#C16BA3",
    accentColor: "#FECCB9",
    backgroundGradient:
      "linear-gradient(180deg, #60276F 0%, #8A4684 46%, #C16BA3 78%, #F8E6DF 100%)",
    features: ["Ngọ Môn", "Điện Thái Hòa", "Tử Cấm Thành", "Nhã Nhạc Cung Đình"],
    poeticVerse: "Mai vàng khoe sắc bờ thành cổ • Sắc xuân rạng ngời chốn hoàng cung"
  },
  {
    id: "ha",
    seasonKey: "ha",
    shortLabel: "Hạ",
    seasonName: "Mùa Hạ",
    seasonSlogan: "Sắc Hạ Thâm Nghiêm — Lăng Minh Mạng Tĩnh Mặc",
    siteId: "lang-minh-mang",
    swatchColor: "#83291A",
    accentColor: "#E99F24",
    backgroundGradient:
      "linear-gradient(180deg, #60276F 0%, #74283A 44%, #83291A 78%, #F4DFD5 100%)",
    features: ["Cửa Đại Hồng Môn", "Hồ Tân Nguyệt", "Đăng Đối Phong Thủy", "Rừng Thông"],
    poeticVerse: "Gió hạ thông reo hồ tĩnh mặc • Đăng đối nghiêm trang thế núi sông"
  },
  {
    id: "thu",
    seasonKey: "thu",
    shortLabel: "Thu",
    seasonName: "Mùa Thu",
    seasonSlogan: "Sắc Thu Trầm Mặc — Lăng Tự Đức Thi Vị",
    siteId: "lang-tu-duc",
    swatchColor: "#E99F24",
    accentColor: "#FECCB9",
    backgroundGradient:
      "linear-gradient(180deg, #60276F 0%, #8E563B 45%, #C98628 78%, #FAF0DD 100%)",
    features: ["Hồ Lưu Khiêm", "Minh Khiêm Đường", "Xung Khiêm Tạ", "Kiến Trúc Thi Ca"],
    poeticVerse: "Lá thu vàng rụng hồ Lưu Khiêm • Cung đàn xưa vọng khúc êm đềm"
  },
  {
    id: "dong",
    seasonKey: "dong",
    shortLabel: "Đông",
    seasonName: "Mùa Đông",
    seasonSlogan: "Sắc Đông Kiêu Sa — Lăng Khải Định Tuyệt Mỹ",
    siteId: "lang-khai-dinh",
    swatchColor: "#FECCB9",
    accentColor: "#E99F24",
    backgroundGradient:
      "linear-gradient(180deg, #4B1D57 0%, #60276F 48%, #98528B 80%, #F4E6EC 100%)",
    features: ["Cung Thiên Định", "Khảm Sành Sứ", "Cửu Long Ẩn Vân", "Giao Thoa Đông – Tây"],
    poeticVerse: "Sương giăng xứ Huế đông huyền ảo • Tinh hoa khảm sứ ánh vàng son"
  }
];

export default function SeasonalMonumentsSection({
  onSelectSite
}: SeasonalMonumentsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardHover, setCardHover] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);
  const lastWheelTimeRef = useRef(0);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const currentSeason = SEASONS[activeIndex];
  const currentSite =
    HERITAGE_SITES.find((s) => s.id === currentSeason.siteId) || HERITAGE_SITES[0];

  const goToSeason = (idx: number, smoothScroll = true) => {
    const clamped = Math.max(0, Math.min(SEASONS.length - 1, idx));
    setActiveIndex(clamped);
    activeIndexRef.current = clamped;

    if (
      smoothScroll &&
      trackRef.current &&
      typeof window !== "undefined" &&
      window.innerWidth >= 768
    ) {
      const rect = trackRef.current.getBoundingClientRect();
      const maxScroll = Math.max(1, rect.height - window.innerHeight);
      const trackAbsoluteTop = window.scrollY + rect.top;
      const targetY = trackAbsoluteTop + (clamped / (SEASONS.length - 1)) * maxScroll;

      isAnimatingRef.current = true;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      setTimeout(() => {
        isAnimatingRef.current = false;
      }, 650);
    }
  };

  // Đồng bộ vị trí cuộn với mùa đang hiển thị trên màn hình lớn
  useEffect(() => {
    const handleScroll = () => {
      if (isAnimatingRef.current || !trackRef.current || window.innerWidth < 768) return;
      const rect = trackRef.current.getBoundingClientRect();
      const windowH = window.innerHeight;
      const scrolled = -rect.top;
      const maxScroll = rect.height - windowH;

      if (maxScroll > 0 && scrolled >= 0 && scrolled <= maxScroll) {
        const rawProgress = scrolled / maxScroll;
        const targetIndex = Math.min(
          SEASONS.length - 1,
          Math.max(0, Math.round(rawProgress * (SEASONS.length - 1)))
        );
        if (targetIndex !== activeIndexRef.current) {
          setActiveIndex(targetIndex);
          activeIndexRef.current = targetIndex;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lăn chuột mượt theo từng mùa khi khung hình đang ghim trên desktop
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return;
      const rect = track.getBoundingClientRect();
      const windowH = window.innerHeight;

      const isPinnedInView = rect.top <= 16 && rect.bottom >= windowH - 16;
      if (!isPinnedInView) return;

      const currentIdx = activeIndexRef.current;
      const delta = e.deltaY;
      if (Math.abs(delta) < 22) return;

      const now = Date.now();
      const timeSinceLast = now - lastWheelTimeRef.current;

      if (delta > 0 && currentIdx < SEASONS.length - 1) {
        e.preventDefault();
        if (timeSinceLast < 550 || isAnimatingRef.current) return;
        lastWheelTimeRef.current = now;
        goToSeason(currentIdx + 1, true);
      } else if (delta < 0 && currentIdx > 0) {
        e.preventDefault();
        if (timeSinceLast < 550 || isAnimatingRef.current) return;
        lastWheelTimeRef.current = now;
        goToSeason(currentIdx - 1, true);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  const progressPercent = (activeIndex / (SEASONS.length - 1)) * 100;

  return (
    <div
      ref={trackRef}
      id="di-tich-tieu-bieu"
      className="relative w-full md:h-[340vh]"
    >
      <section className="relative md:sticky md:top-0 md:min-h-screen w-full flex flex-col justify-center py-12 sm:py-16 md:py-14 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        {/* Nền chuyển sắc mượt theo bảng màu nhận diện Di Sản Văn Hóa Huế */}
        {SEASONS.map((season, idx) => (
          <div
            key={season.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out pointer-events-none ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{ background: season.backgroundGradient }}
          />
        ))}

        {/* Nội dung chính — bố cục luồng tự nhiên, không bao giờ đè chữ */}
        <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col gap-6 sm:gap-7">
          {/* 1. Phần đầu: Nhãn mục + Thanh chọn 4 mùa giản đơn + Tiêu đề */}
          <div className="flex flex-col items-center text-center gap-4">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#FECCB9]">
              Di Tích Tiêu Biểu Bốn Mùa Cố Đô
            </span>

            {/* Thanh điều hướng 4 mùa tinh gọn, đồng bộ bảng màu */}
            <div className="w-full max-w-lg px-2">
              <div className="grid grid-cols-4 gap-2 mb-3">
                {SEASONS.map((season, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={season.id}
                      type="button"
                      onClick={() => goToSeason(idx, true)}
                      className={`py-1.5 px-2 rounded-lg text-xs sm:text-sm font-serif transition-all ${
                        isActive
                          ? "text-[#FDFBF7] font-bold"
                          : "text-[#FECCB9]/70 hover:text-[#FDFBF7] font-medium"
                      }`}
                    >
                      {season.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Đường thanh trượt mảnh */}
              <div className="relative h-1.5 rounded-full bg-[#FDFBF7]/20">
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${progressPercent}%`,
                    backgroundColor: currentSeason.accentColor
                  }}
                />
                {SEASONS.map((season, idx) => {
                  const isActive = idx === activeIndex;
                  const leftPct = (idx / (SEASONS.length - 1)) * 100;
                  return (
                    <button
                      key={season.id}
                      type="button"
                      onClick={() => goToSeason(idx, true)}
                      aria-label={`Chọn ${season.seasonName}`}
                      style={{
                        left: `${leftPct}%`,
                        backgroundColor: isActive ? season.swatchColor : "#FDFBF7"
                      }}
                      className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-4 h-4 ring-2 ring-[#FDFBF7] shadow-md scale-110"
                          : "w-2.5 h-2.5 opacity-60 hover:opacity-100"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Tiêu đề & câu thơ — luôn tách biệt hoàn toàn với thẻ di tích */}
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDFBF7] leading-snug">
                {currentSeason.seasonSlogan}
              </h2>
              <p className="text-xs sm:text-sm text-[#FECCB9]/90 italic font-serif">
                “{currentSeason.poeticVerse}”
              </p>
            </div>
          </div>

          {/* 2. Thẻ di tích — Bố cục 2 cột thoáng nhẹ, dễ đọc, dễ tương tác */}
          <div
            className="bg-[#FDFBF7] text-[#2B182E] rounded-2xl sm:rounded-3xl shadow-xl border border-[#FECCB9]/60 overflow-hidden grid grid-cols-1 md:grid-cols-12"
            onMouseEnter={() => setCardHover(true)}
            onMouseLeave={() => setCardHover(false)}
          >
            {/* Cột trái: Ảnh di tích sạch sẽ, không chữ đè */}
            <div
              onClick={() => onSelectSite(currentSite)}
              className="md:col-span-6 relative aspect-[16/10] md:aspect-auto md:min-h-[320px] lg:min-h-[360px] bg-stone-200 overflow-hidden cursor-pointer group"
            >
              <img
                src={
                  cardHover && currentSite.images[1]
                    ? currentSite.images[1]
                    : currentSite.thumbnail
                }
                alt={currentSite.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>

            {/* Cột phải: Thông tin di tích hài hòa, rõ ràng */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3.5">
                {/* Hàng nhãn mùa & giá vé */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#60276F]">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: currentSeason.swatchColor }}
                    />
                    {currentSeason.seasonName} • UNESCO 1993
                  </span>

                  <span className="text-xs font-semibold text-[#83291A] bg-[#FECCB9]/45 px-3 py-1 rounded-full">
                    {currentSite.priceAdult > 0
                      ? `${currentSite.priceAdult.toLocaleString("vi-VN")} đ / vé`
                      : "Miễn phí"}
                  </span>
                </div>

                {/* Tên di tích & mô tả */}
                <div>
                  <h3 className="font-serif font-bold text-2xl sm:text-[26px] text-[#60276F] leading-tight">
                    {currentSite.name}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed mt-2 line-clamp-3">
                    {currentSite.shortDesc}
                  </p>
                </div>

                {/* Địa chỉ & Giờ mở cửa */}
                <div className="space-y-1.5 pt-1 text-xs sm:text-[13px] text-stone-600">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#83291A] flex-shrink-0 mt-0.5" />
                    <span>{currentSite.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#E99F24] flex-shrink-0" />
                    <span>Giờ mở cửa: {currentSite.summerHours}</span>
                  </div>
                </div>

                {/* Điểm nổi bật tinh gọn */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {currentSeason.features.map((feat, i) => (
                    <span
                      key={i}
                      className="text-xs text-[#60276F] bg-[#60276F]/[0.07] px-2.5 py-1 rounded-full"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Nút hành động cơ bản, dễ bấm */}
              <div className="pt-2 border-t border-stone-200/80 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectSite(currentSite)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#60276F] hover:bg-[#83291A] text-[#FDFBF7] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Xem chi tiết di tích</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <span className="text-xs text-stone-400 hidden sm:inline">
                  {activeIndex + 1} / {SEASONS.length}
                </span>
              </div>
            </div>
          </div>

          {/* 3. Điều hướng chuyển mùa nhẹ nhàng */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goToSeason(activeIndex - 1, true)}
              disabled={activeIndex === 0}
              className="w-9 h-9 rounded-full bg-[#FDFBF7]/85 hover:bg-[#FDFBF7] disabled:opacity-40 text-[#60276F] flex items-center justify-center shadow-sm transition-all"
              aria-label="Mùa trước"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {SEASONS.map((s, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSeason(idx, true)}
                    aria-label={`Chuyển tới ${s.seasonName}`}
                    aria-pressed={isActive}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive ? "w-7" : "w-2.5 bg-[#60276F]/30 hover:bg-[#60276F]/55"
                    }`}
                    style={isActive ? { backgroundColor: "#60276F" } : {}}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goToSeason(activeIndex + 1, true)}
              disabled={activeIndex === SEASONS.length - 1}
              className="w-9 h-9 rounded-full bg-[#FDFBF7]/85 hover:bg-[#FDFBF7] disabled:opacity-40 text-[#60276F] flex items-center justify-center shadow-sm transition-all"
              aria-label="Mùa tiếp theo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

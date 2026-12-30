"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  HERITAGE_SITES,
  BRAND_LAUNCH_EVENT,
  CULTURAL_VALUES,
  COMPANY_INFO,
  HeritageSite
} from "@/data/heritageData";
import { MonumentDetailModal } from "@/components/MonumentDetailModal";
import { MistoryHeroBanner } from "@/components/MistoryHeroBanner";
import SeasonalMonumentsSection from "@/components/SeasonalMonumentsSection";
import {
  Compass,
  MapPin,
  Calendar,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Play,
  Award,
  Clock,
  Gift,
  Camera,
  CheckCircle2,
  Layers,
  ArrowUpRight
} from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [selectedSite, setSelectedSite] = useState<HeritageSite | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);

  const filteredSites = HERITAGE_SITES.filter((site) => {
    if (categoryFilter === "all") return true;
    return site.category === categoryFilter;
  });

  const handleBookNow = (site: HeritageSite) => {
    router.push(`/dat-ve?site=${site.id}`);
  };

  return (
    <div className="space-y-24 pb-20">
      {/* 1. MISTORY ANIMATED HERO BANNER & INTRO CLOUDS */}
      <MistoryHeroBanner />

      {/* 1.1 INTRO HERITAGE HIGHLIGHT (ĐƯA XUỐNG DƯỚI BANNER) */}
      <section id="gioi-thieu" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pt-4 relative">
        {/* Mây Khảm Sành Sứ trang trí hai bên */}
        <img
          src="/images/kham-su/may-5.png"
          alt=""
          className="absolute -top-4 -left-8 xl:-left-16 w-36 sm:w-44 opacity-80 pointer-events-none select-none animate-cloud-float hidden md:block drop-shadow-sm"
        />
        <img
          src="/images/kham-su/may-6.png"
          alt=""
          className="absolute -bottom-6 -right-8 xl:-right-16 w-36 sm:w-44 opacity-80 pointer-events-none select-none animate-cloud-reverse hidden md:block drop-shadow-sm"
        />

        {/* UNESCO Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/90 border border-amber-300 text-amber-900 text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-sm">
          <Sparkles className="w-4 h-4 text-amber-700" />
          <span>Di Sản Văn Hóa Thế Giới UNESCO 1993</span>
        </div>

        {/* Title & Slogan */}
        <div className="space-y-3">
          <h1 className="font-heritage font-bold text-2xl sm:text-4xl lg:text-[42px] tracking-normal leading-snug text-stone-900">
            Khám Phá Di Sản
            <span className="block mt-1 font-heritage font-bold text-xl sm:text-3xl lg:text-[34px] text-[#83291A]">
              Cố Đô Huế – Khảm Sắc Cố Đô
            </span>
          </h1>
          <p className="max-w-3xl mx-auto text-base sm:text-[17px] text-stone-600 font-normal leading-relaxed">
            Hành trình trở về kinh đô triều Nguyễn, nơi tinh hoa kiến trúc phong thủy đỉnh cao giao hòa cùng nghệ thuật khảm sành sứ độc bản ngàn năm.
          </p>
        </div>

        {/* Action Navigation Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            href="#di-tich"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-red-950 via-amber-800 to-red-900 hover:from-red-900 hover:to-amber-700 text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-lg border border-amber-400/40 transition-all active:scale-95 flex items-center justify-center gap-2 group"
          >
            <Compass className="w-4 h-4 text-amber-300 group-hover:rotate-45 transition-transform" />
            <span>Khám phá 14 di tích</span>
          </a>

          <a
            href="#gia-tri-van-hoa"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-red-950 via-amber-800 to-red-900 hover:from-red-900 hover:to-amber-700 text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-lg border border-amber-400/40 transition-all active:scale-95 flex items-center justify-center gap-2 group"
          >
            <Sparkles className="w-4 h-4 text-amber-300 group-hover:scale-110 transition-transform" />
            <span>Khảm Sắc Cố Đô</span>
          </a>
        </div>
      </section>

      {/* Quick Stats Microbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="bg-white/95 backdrop-blur-md border border-amber-300/80 rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-all">
            <div className="text-2xl sm:text-3xl font-serif font-black text-[#83291A]">1993</div>
            <div className="text-[13px] text-stone-600 mt-1.5 font-medium leading-snug [text-wrap:balance]">UNESCO Công nhận Di sản đầu tiên của VN</div>
          </div>
          <div className="bg-white/95 backdrop-blur-md border border-amber-300/80 rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-all">
            <div className="text-2xl sm:text-3xl font-serif font-black text-[#83291A]">14+</div>
            <div className="text-[13px] text-stone-600 mt-1.5 font-medium leading-snug [text-wrap:balance]">Quần thể Di tích &amp; Lăng tẩm Hoàng gia</div>
          </div>
          <div className="bg-white/95 backdrop-blur-md border border-amber-300/80 rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-all">
            <div className="text-2xl sm:text-3xl font-serif font-black text-[#83291A]">100%</div>
            <div className="text-[13px] text-stone-600 mt-1.5 font-medium leading-snug [text-wrap:balance]">Vé điện tử QR quét tại cổng vào ngay</div>
          </div>
          <div className="bg-white/95 backdrop-blur-md border border-amber-300/80 rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-all">
            <div className="text-2xl sm:text-3xl font-serif font-black text-[#83291A]">8 Tuyến</div>
            <div className="text-[13px] text-stone-600 mt-1.5 font-medium leading-snug [text-wrap:balance]">Vé tuyến ưu đãi tiết kiệm tới 120.000 đ</div>
          </div>
        </div>
      </div>

      {/* 2. GIỚI THIỆU DI SẢN HUẾ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <img
          src="/images/kham-su/may-1.png"
          alt=""
          className="absolute -top-10 -right-6 xl:-right-12 w-36 sm:w-44 opacity-85 pointer-events-none select-none animate-cloud-float hidden md:block drop-shadow-sm z-10"
        />
        <img
          src="/images/kham-su/may-4.png"
          alt=""
          className="absolute -bottom-8 -left-6 xl:-left-12 w-32 sm:w-40 opacity-80 pointer-events-none select-none animate-cloud-reverse hidden md:block drop-shadow-sm z-10"
        />
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-amber-200/70 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100/80 px-3 py-1 rounded-full">
              <Award className="w-3.5 h-3.5 text-amber-700" />
              Tổng Quan Di Sản Cố Đô
            </div>
            <h2 className="font-serif font-black text-3xl sm:text-4xl text-stone-900 leading-tight">
              Kinh Đô Triều Nguyễn & Kho Tàng Văn Hóa Vô Giá
            </h2>
            <div className="space-y-4 text-stone-600 text-[15px] sm:text-base leading-relaxed">
              <p className="font-sans not-italic font-medium text-[15px] sm:text-base text-stone-700 bg-amber-50/70 p-4 rounded-2xl border-l-4 border-amber-600 leading-relaxed">
                “Quần thể di tích Cố đô Huế là kinh đô của triều đại nhà Nguyễn (1802–1945) và là di sản văn hóa thế giới đầu tiên của Việt Nam được UNESCO công nhận vào năm 1993. Tọa lạc dọc bờ sông Hương thơ mộng, quần thể nổi bật với quy hoạch phong thủy đỉnh cao gồm Kinh thành, Hoàng thành, Tử Cấm thành cùng hệ thống lăng tẩm mang kiến trúc độc đáo. Nơi đây là trung tâm lưu giữ kho tàng văn hóa vô giá, tiêu biểu như Nhã nhạc cung đình Huế, Châu bản và Mộc bản triều Nguyễn.”
              </p>
              <p>
                Mỗi công trình kiến trúc tại Huế không chỉ chứng kiến giai đoạn chuyển biến lịch sử quan trọng mà còn phản ánh trọn vẹn đời sống nghệ thuật và tinh thần của vương triều phong kiến cuối cùng tại Việt Nam.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/kham-pha"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-950 text-amber-100 font-bold text-xs uppercase tracking-wider hover:bg-red-900 transition-colors"
              >
                <span>Xem chi tiết các di tích</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/hanh-trinh"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-stone-300 text-stone-700 font-bold text-xs uppercase tracking-wider hover:bg-stone-50 transition-colors"
              >
                <span>Gợi ý lịch trình tham quan</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-300 aspect-[4/3]">
              <img
                src="/images/hue/dai-noi/img_0568.jpg"
                alt="Đại Nội Huế Hoàng Thành"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300">
                  Kinh thành Huế
                </span>
                <div className="font-serif font-bold text-lg text-amber-100">
                  Cổng Ngọ Môn & Điện Thái Hòa
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TVC QUẢNG BÁ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="bg-[#2B1233] text-white rounded-3xl overflow-hidden shadow-xl border border-[#FECCB9]/20">
          <div className="p-6 sm:p-9 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#FDF8F2]">
                TVC Quảng Bá Di Sản Cố Đô Huế
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#FECCB9]/85 max-w-md leading-relaxed">
              Thưởng thức những thước phim khắc họa vẻ đẹp trầm mặc của thành quách, cung điện và tinh hoa di sản xứ Huế.
            </p>
          </div>

          {/* Video Player Container */}
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
            {!isPlayingVideo ? (
              <div
                className="relative w-full h-full group cursor-pointer"
                onClick={() => setIsPlayingVideo(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIsPlayingVideo(true);
                  }
                }}
                aria-label="Phát TVC Quảng Bá Di Sản Cố Đô Huế"
              >
                <img
                  src="/images/tvc-poster.jpg"
                  alt="TVC Di sản Huế"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#60276F]/90 group-hover:bg-[#83291A] text-[#FDF8F2] flex items-center justify-center shadow-xl group-hover:scale-105 transition-all border-2 border-[#FECCB9]/80">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 text-[#FDF8F2] fill-[#FDF8F2]" />
                  </div>
                </div>

                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-[#FDF8F2]/90">
                  <span className="bg-black/55 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                    Nhấn để phát TVC giới thiệu Quần thể Di tích Cố đô Huế
                  </span>
                  <span className="bg-[#E99F24] text-[#2B1233] font-semibold px-2.5 py-1 rounded-md">
                    TVC
                  </span>
                </div>
              </div>
            ) : (
              <video
                className="w-full h-full object-contain bg-black"
                src="/videos/tvc-web.mp4"
                poster="/images/tvc-poster.jpg"
                controls
                autoPlay
                playsInline
                preload="metadata"
              >
                Trình duyệt của bạn không hỗ trợ phát video trực tiếp.
              </video>
            )}
          </div>
        </div>
      </section>

      {/* 4. DI TÍCH TIÊU BIỂU THEO BỐN MÙA (CHUYỂN ĐỘNG SLIDER XUÂN - HẠ - THU - ĐÔNG) */}
      <SeasonalMonumentsSection onSelectSite={(site) => setSelectedSite(site)} />

      {/* 5. TOÀN BỘ 14 DI TÍCH VỚI BỘ LỌC CHI TIẾT */}
      <section id="di-tich" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative">
        {/* Mây Khảm Sành Sứ trang trí */}
        <img
          src="/images/kham-su/may-3.png"
          alt=""
          className="absolute -top-6 -left-10 xl:-left-16 w-40 opacity-80 pointer-events-none select-none animate-cloud-float hidden md:block drop-shadow-sm"
        />
        <img
          src="/images/kham-su/may-5.png"
          alt=""
          className="absolute top-10 -right-10 xl:-right-16 w-36 opacity-80 pointer-events-none select-none animate-cloud-reverse hidden md:block drop-shadow-sm"
        />

        <div className="text-center max-w-5xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            Quần Thể Di Tích
          </span>
          <h2 className="font-serif font-black text-2xl sm:text-3xl lg:text-[34px] text-stone-900 lg:whitespace-nowrap">
            Khám Phá Toàn Bộ 14 Điểm Đến Di Tích Cố Đô
          </h2>
          <p className="text-[15px] sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
            Tìm hiểu chi tiết từng công trình lịch sử tráng lệ, từ Đại Nội uy nghiêm, hệ thống lăng tẩm hoàng gia đến các cung điện giao thoa văn hóa Đông – Tây.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: "all", label: "Tất cả (14 di tích)" },
            { id: "hoang-cung", label: "Hoàng Cung & Kinh Thành" },
            { id: "lang-tam", label: "Lăng Tẩm Các Vua" },
            { id: "cung-dien", label: "Cung Điện Hoàng Gia" },
            { id: "di-tich-khac", label: "Di Tích Lịch Sử Khác" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${categoryFilter === cat.id
                ? "bg-red-950 text-amber-300 shadow-md ring-2 ring-amber-500"
                : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Monument Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSites.map((site) => (
            <div
              key={site.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-amber-200/80 hover:shadow-2xl transition-all duration-300 flex flex-col group"
            >
              {/* Card Image */}
              <div className="relative h-56 w-full overflow-hidden bg-stone-100">
                <img
                  src={site.thumbnail}
                  alt={site.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />

                {/* Category Pill */}
                <span className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-amber-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-amber-500/30">
                  {site.category === "hoang-cung" ? "Kinh Thành" : site.category === "lang-tam" ? "Lăng Tẩm" : site.category === "cung-dien" ? "Cung Điện" : "Di Tích"}
                </span>

                {/* Price Tag */}
                <div className="absolute top-3 right-3 bg-red-900/90 text-white text-xs font-bold px-3 py-1 rounded-full shadow border border-amber-400/40">
                  {site.priceAdult > 0 ? `${site.priceAdult.toLocaleString("vi-VN")} đ` : "Miễn phí vé"}
                </div>

                {/* Title on image bottom */}
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="font-serif font-bold text-lg text-amber-100 group-hover:text-amber-200 transition-colors">
                    {site.name}
                  </h3>
                  <p className="text-[11px] text-stone-300 italic">{site.englishName}</p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start gap-1.5 text-[13px] text-stone-500">
                    <MapPin className="w-3.5 h-3.5 text-red-700 flex-shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{site.address}</span>
                  </div>
                  <p className="text-[13.5px] text-stone-600 line-clamp-3 leading-relaxed">
                    {site.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => setSelectedSite(site)}
                    className="w-full py-2.5 px-4 rounded-xl border border-amber-300/80 bg-amber-50/70 hover:bg-amber-100/90 text-amber-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 group"
                  >
                    <span>Xem chi tiết di tích</span>
                    <ChevronRight className="w-3.5 h-3.5 text-amber-800 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. KHÁM PHÁ GIÁ TRỊ VĂN HÓA */}
      <section id="gia-tri-van-hoa" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative">
        <img
          src="/images/kham-su/may-4.png"
          alt=""
          className="absolute -top-8 -left-10 xl:-left-16 w-32 opacity-80 pointer-events-none select-none animate-cloud-float hidden md:block drop-shadow-sm"
        />
        <img
          src="/images/kham-su/may-2.png"
          alt=""
          className="absolute -top-8 -right-10 xl:-right-16 w-40 opacity-80 pointer-events-none select-none animate-cloud-reverse hidden md:block drop-shadow-sm"
        />
        <div className="text-center max-w-5xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            Giá Trị Văn Hóa Nghệ Thuật
          </span>
          <h2 className="font-serif font-black text-2xl sm:text-3xl lg:text-[34px] text-stone-900 lg:whitespace-nowrap">
            Kiến Trúc Cung Đình & Nghệ Thuật Khảm Sành Sứ
          </h2>
          <p className="text-[15px] sm:text-base text-stone-600 mx-auto leading-relaxed lg:whitespace-nowrap">
            Nơi hội tụ những giá trị thẩm mỹ, tư tưởng trật tự vương triều và bàn tay tài hoa của nghệ nhân xứ kinh kỳ.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CULTURAL_VALUES.map((val) => (
            <div
              key={val.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl border border-amber-200/80 flex flex-col"
            >
              <div className="h-64 relative overflow-hidden">
                <img
                  src={val.image}
                  alt={val.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">
                    {val.subtitle}
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-amber-100 mt-1">
                    {val.title}
                  </h3>
                </div>
              </div>
              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <blockquote className="font-sans not-italic font-medium text-[15px] sm:text-base text-stone-700 bg-amber-50/80 p-4 rounded-2xl border-l-4 border-amber-600 leading-relaxed">
                  “{val.quote}”
                </blockquote>
                <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SỰ KIỆN RA MẮT BỘ NHẬN DIỆN MỚI: Khảm Sắc Cố Đô */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <img
          src="/images/kham-su/may-6.png"
          alt=""
          className="absolute -top-10 -right-10 w-40 opacity-80 pointer-events-none select-none animate-cloud-reverse hidden md:block drop-shadow-sm"
        />
        <div className="bg-gradient-to-br from-stone-950 via-red-950 to-stone-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-amber-500/40 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-600/90 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full animate-pulse">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {BRAND_LAUNCH_EVENT.status}
              </div>
              <h2 className="font-serif font-black text-3xl sm:text-4xl text-amber-100 mt-2">
                Chiến Dịch: “{BRAND_LAUNCH_EVENT.campaignName}”
              </h2>
              <p className="text-xs text-amber-300 mt-1 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-400" />
                Thời gian diễn ra: {BRAND_LAUNCH_EVENT.timeframe}
              </p>
            </div>
            <p className="text-sm text-stone-300 max-w-md leading-relaxed">
              {BRAND_LAUNCH_EVENT.overview}
            </p>
          </div>

          {/* Activities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Online Mini Game */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <Gift className="w-5 h-5" />
                </div>
                <h4 className="font-serif font-bold text-base text-amber-200">
                  {BRAND_LAUNCH_EVENT.onlineActivity.title}
                </h4>
                <div className="text-[11px] text-amber-300 font-semibold">
                  Thời gian: {BRAND_LAUNCH_EVENT.onlineActivity.time}
                </div>
                <p className="text-sm text-stone-300 leading-relaxed">
                  Chụp ảnh / quay video check-in tại các điểm di tích Huế, đăng bài kèm hashtag trên Fanpage để nhận giải.
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 text-xs text-amber-300 font-medium">
                🎁 Giải thưởng: {BRAND_LAUNCH_EVENT.onlineActivity.prize}
              </div>
            </div>

            {/* Offline 1 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <Camera className="w-5 h-5" />
                </div>
                <h4 className="font-serif font-bold text-base text-amber-200">
                  {BRAND_LAUNCH_EVENT.offlineEvents[0].name}
                </h4>
                <div className="text-[11px] text-amber-300 font-semibold">
                  Thời gian: {BRAND_LAUNCH_EVENT.offlineEvents[0].time}
                </div>
                <p className="text-sm text-stone-300 leading-relaxed">
                  {BRAND_LAUNCH_EVENT.offlineEvents[0].description}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 text-xs text-stone-400">
                Địa điểm: {BRAND_LAUNCH_EVENT.offlineEvents[0].location}
              </div>
            </div>

            {/* Offline 2 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="font-serif font-bold text-base text-amber-200">
                  {BRAND_LAUNCH_EVENT.offlineEvents[1].name}
                </h4>
                <div className="text-[11px] text-amber-300 font-semibold">
                  Thời gian: {BRAND_LAUNCH_EVENT.offlineEvents[1].time}
                </div>
                <p className="text-sm text-stone-300 leading-relaxed">
                  {BRAND_LAUNCH_EVENT.offlineEvents[1].description}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 text-xs text-stone-400">
                Địa điểm: {BRAND_LAUNCH_EVENT.offlineEvents[1].location}
              </div>
            </div>
          </div>

          <div className="text-center pt-4">
            <a
              href={COMPANY_INFO.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all"
            >
              <span>Tham gia Mini Game trên Fanpage chính thức</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. HERITAGE EXPLORATION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <img
          src="/images/kham-su/may-1.png"
          alt=""
          className="absolute -top-12 -left-10 w-40 opacity-80 pointer-events-none select-none animate-cloud-float hidden md:block drop-shadow-sm"
        />
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-red-950 via-stone-900 to-amber-950 text-white p-8 sm:p-12 shadow-2xl border border-amber-400/40 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              Hành Trình Di Sản Cố Đô
            </span>
            <h2 className="font-serif font-black text-3xl sm:text-4xl text-amber-100">
              Khám Phá Toàn Diện 14 Di Tích Tiêu Biểu
            </h2>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Tìm hiểu sâu sắc về lịch sử, kiến trúc phong thủy và tinh hoa nghệ thuật khảm sành sứ độc bản của Quần thể Di tích Cố đô Huế.
            </p>
          </div>

          <div className="flex-shrink-0">
            <Link
              href="/kham-pha"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-black text-sm uppercase tracking-wider shadow-2xl transition-all active:scale-95 flex items-center gap-2"
            >
              <Compass className="w-5 h-5 text-stone-950" />
              <span>Xem chi tiết khám phá</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Monument Detail Modal */}
      <MonumentDetailModal
        site={selectedSite}
        onClose={() => setSelectedSite(null)}
        onBookNow={handleBookNow}
      />
    </div>
  );
}

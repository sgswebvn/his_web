"use client";

import React from "react";
import Link from "next/link";
import { TOUR_JOURNEYS } from "@/data/heritageData";
import {
  Compass,
  MapPin,
  Clock,
  Ticket,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Calendar,
  AlertCircle
} from "lucide-react";

export default function HanhTrinhPage() {
  return (
    <div className="overflow-x-clip">
    <div className="space-y-16 py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      {/* Page Title */}
      <div className="text-center max-w-5xl mx-auto space-y-4 relative">
        <img
          src="/images/kham-su/may-2.png"
          alt=""
          className="hidden md:block absolute -top-6 -left-16 lg:-left-20 w-32 opacity-85 pointer-events-none select-none animate-cloud-float drop-shadow-sm"
        />
        <img
          src="/images/kham-su/may-4.png"
          alt=""
          className="hidden md:block absolute -top-4 -right-14 lg:-right-20 w-32 opacity-85 pointer-events-none select-none animate-cloud-reverse drop-shadow-sm"
        />
        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full">
          <Compass className="w-4 h-4 text-amber-700" />
          Chạm Bước Chân – Khám Phá Cố Đô
        </span>
        <h1 className="font-serif font-black text-3xl sm:text-[44px] leading-tight text-stone-900 tracking-tight lg:whitespace-nowrap">
          Hành Trình Tham Quan Di Sản Huế
        </h1>
        <p className="text-base sm:text-[17px] text-stone-600 leading-relaxed max-w-[860px] mx-auto [text-wrap:balance]">
          Mỗi hành trình tại Huế là cơ hội tìm hiểu những dấu ấn lịch sử và vẻ đẹp kiến trúc của triều Nguyễn. Dù chỉ có nửa ngày hay trọn một ngày, du khách đều có thể lựa chọn tuyến tham quan phù hợp với thời gian và sở thích của mình.
        </p>
      </div>

      {/* Journeys List */}
      <div className="space-y-12 relative">
        {TOUR_JOURNEYS.map((journey, jIdx) => {
          const leftCloud = jIdx === 0 ? "/images/kham-su/may-5.png" : jIdx === 1 ? "/images/kham-su/may-1.png" : "/images/kham-su/may-2.png";
          const rightCloud = jIdx === 0 ? "/images/kham-su/may-3.png" : jIdx === 1 ? "/images/kham-su/may-6.png" : "/images/kham-su/may-4.png";
          return (
          <div key={journey.id} className="relative">
            {/* Mây khảm sành sứ hai bên lề từng lộ trình */}
            <img
              src={leftCloud}
              alt=""
              className="hidden xl:block absolute -left-28 2xl:-left-36 bottom-6 w-32 opacity-80 pointer-events-none select-none animate-cloud-float drop-shadow-sm"
            />
            <img
              src={rightCloud}
              alt=""
              className="hidden xl:block absolute -right-28 2xl:-right-36 top-8 w-32 opacity-80 pointer-events-none select-none animate-cloud-reverse drop-shadow-sm"
            />
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-amber-200/80 p-6 sm:p-10 space-y-8 relative z-10">
            {/* Header info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-6">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-red-900 bg-red-100 px-3 py-1 rounded-full mb-2">
                  {journey.duration}
                </span>
                <h2 className="font-serif font-black text-2xl sm:text-3xl text-stone-900">
                  {journey.title}
                </h2>
                <div className="flex items-center gap-2 text-sm text-amber-800 font-semibold mt-1">
                  <MapPin className="w-4 h-4 text-amber-700" />
                  <span>Lộ trình: {journey.route}</span>
                </div>
              </div>

              <Link
                href="/dat-ve"
                className="self-start md:self-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-red-900 to-amber-700 hover:from-red-800 hover:to-amber-600 text-white font-bold text-xs uppercase tracking-wider shadow transition-all flex items-center gap-2"
              >
                <Ticket className="w-4 h-4 text-amber-300" />
                <span>Đặt vé cho tuyến này</span>
              </Link>
            </div>

            {journey.description && (
              <p className="text-[15px] text-stone-600 leading-relaxed">
                {journey.description}
              </p>
            )}

            {/* Timeline Stops */}
            <div className="space-y-6">
              <h3 className="font-serif font-bold text-lg text-stone-900 border-l-4 border-amber-600 pl-3">
                Lịch trình chi tiết từng điểm đến:
              </h3>
              <div className={`grid grid-cols-1 md:grid-cols-2 ${journey.stops.length >= 4 ? "lg:grid-cols-4" : ""} gap-6`}>
                {journey.stops.map((stop, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-100/80 px-2.5 py-1 rounded-lg w-fit">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{stop.time}</span>
                      </div>
                      <h4 className="font-serif font-bold text-lg text-stone-900">
                        {stop.siteName}
                      </h4>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {stop.description}
                      </p>
                    </div>

                    {stop.ticketTip && (
                      <div className="pt-3 border-t border-stone-200/60 text-xs sm:text-[13px] text-amber-900 font-semibold">
                        💡 {stop.ticketTip}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {journey.tips.length > 0 && (
              <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200 text-sm text-stone-700 space-y-2.5">
                <div className="font-bold text-stone-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-700" />
                  Mẹo tham quan hữu ích:
                </div>
                <ul className="space-y-1.5 list-disc list-inside text-stone-700 leading-relaxed">
                  {journey.tips.map((tip, tIdx) => (
                    <li key={tIdx}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
            </div>
          </div>
          );
        })}
      </div>
    </div>
    </div>
  );
}


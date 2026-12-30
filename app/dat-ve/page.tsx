import React, { Suspense } from "react";
import { DesktopBookingSection } from "@/components/DesktopBookingSection";
import { COMPANY_INFO } from "@/data/heritageData";
import { Ticket, Clock, ShieldCheck, CheckCircle2, AlertCircle, HelpCircle } from "lucide-react";

export default function DatVePage({
  searchParams
}: {
  searchParams?: { site?: string; route?: string };
}) {
  const initialSiteId = searchParams?.site || "dai-noi";
  const initialRouteId = searchParams?.route || "tuyen-6";

  return (
    <div className="overflow-x-clip">
    <div className="space-y-12 py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      {/* Page Title */}
      <div className="text-center max-w-4xl mx-auto space-y-4 relative">
        <img
          src="/images/kham-su/may-1.png"
          alt=""
          className="hidden md:block absolute -top-6 -left-24 lg:-left-32 w-32 opacity-85 pointer-events-none select-none animate-cloud-float drop-shadow-sm"
        />
        <img
          src="/images/kham-su/may-6.png"
          alt=""
          className="hidden md:block absolute -top-4 -right-20 lg:-right-28 w-32 opacity-85 pointer-events-none select-none animate-cloud-reverse drop-shadow-sm"
        />
        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full">
          <Ticket className="w-4 h-4 text-amber-700" />
          Hệ Thống Đặt Vé Trực Tuyến
        </span>
        <h1 className="font-serif font-black text-3xl sm:text-[44px] leading-tight text-stone-900 tracking-tight">
          Đặt Vé Tham Quan Cố Đô Huế
        </h1>
        <p className="text-base sm:text-[17px] text-stone-600 leading-relaxed max-w-[860px] mx-auto [text-wrap:balance]">
          Lựa chọn vé đơn điểm hoặc vé tuyến ưu đãi, thanh toán trực tuyến tiện lợi và nhận ngay vé điện tử có mã QR soát vé tự động tại cổng.
        </p>
      </div>

      {/* 5-step process visual bar */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-amber-200/80">
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-xs">
          {[
            { step: "Bước 1", title: "Chọn loại vé", desc: "Lựa chọn vé đơn điểm hoặc vé theo tuyến tham quan." },
            { step: "Bước 2", title: "Chọn ngày và số lượng", desc: "Xác định ngày tham quan (hiển thị dự báo thời tiết), số lượng vé người lớn và trẻ em." },
            { step: "Bước 3", title: "Nhập thông tin", desc: "Cung cấp thông tin người đặt vé để xác nhận đơn hàng." },
            { step: "Bước 4", title: "Thanh toán", desc: "Kiểm tra thông tin và thực hiện thanh toán theo phương thức được hỗ trợ." },
            { step: "Bước 5", title: "Nhận vé điện tử", desc: "Nhận vé có mã QR để sử dụng khi tham quan theo quy định." }
          ].map((s, idx) => (
            <div key={idx} className="relative flex flex-col space-y-1 p-3 bg-stone-50 rounded-2xl border border-stone-100">
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest">{s.step}</span>
              <span className="font-bold text-stone-900">{s.title}</span>
              <span className="text-[11px] text-stone-500 leading-relaxed">{s.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Interactive Booking Component */}
      <div className="relative">
        <img
          src="/images/kham-su/may-2.png"
          alt=""
          className="hidden xl:block absolute top-[34%] -left-28 2xl:-left-36 w-32 opacity-80 pointer-events-none select-none animate-cloud-float drop-shadow-sm"
        />
        <img
          src="/images/kham-su/may-4.png"
          alt=""
          className="hidden xl:block absolute top-[62%] -right-28 2xl:-right-36 w-32 opacity-80 pointer-events-none select-none animate-cloud-reverse drop-shadow-sm"
        />
        <img
          src="/images/kham-su/may-3.png"
          alt=""
          className="hidden xl:block absolute bottom-12 -left-28 2xl:-left-36 w-32 opacity-80 pointer-events-none select-none animate-cloud-float drop-shadow-sm"
        />
        <Suspense fallback={<div className="py-20 text-center font-bold">Đang tải biểu mẫu đặt vé...</div>}>
          <DesktopBookingSection initialSiteId={initialSiteId} initialRouteId={initialRouteId} />
        </Suspense>
      </div>

      {/* Visiting Regulations & Times */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-8 space-y-6 relative">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-800" />
          <h3 className="font-serif font-bold text-lg text-stone-900">
            Quy Định Thời Gian Tham Quan & Giờ Mở Cửa
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-stone-700">
          <div className="bg-white p-5 rounded-2xl border border-amber-200/80 space-y-2">
            <span className="font-bold text-red-950 block">1. Thời gian mở cửa bán vé phục vụ du khách:</span>
            <div className="space-y-1 text-stone-600">
              <p>• <strong>Mùa hè (từ 16/3 đến 15/10):</strong> 6h30 đến 17h30</p>
              <p>• <strong>Mùa đông (từ 16/10 đến 15/3 năm sau):</strong> 07h00 đến 17h00</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-amber-200/80 space-y-2">
            <span className="font-bold text-red-950 block">2. Thời gian đóng cửa ngừng phục vụ khách tham quan (60 phút kể từ khi kết thúc bán vé):</span>
            <div className="space-y-1 text-stone-600">
              <p>• <strong>Mùa hè (từ 16/3 đến 15/10):</strong> đóng cửa lúc 18h30</p>
              <p>• <strong>Mùa đông (từ 16/10 đến 15/3 năm sau):</strong> đóng cửa lúc 18h00</p>
            </div>
          </div>
        </div>

        {/* Nội quy tham quan */}
        <div className="space-y-3 pt-2">
          <h4 className="font-serif font-bold text-base text-stone-900">
            Nội quy tham quan:
          </h4>
          <ol className="space-y-2 text-sm text-stone-600 leading-relaxed list-decimal list-inside">
            {COMPANY_INFO.rules.map((rule, idx) => (
              <li key={idx} className="bg-white/90 p-3 rounded-xl border border-amber-200/60">
                {rule}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
    </div>
  );
}


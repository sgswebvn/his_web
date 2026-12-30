"use client";

import React, { useState } from "react";
import { COMPANY_INFO } from "@/data/heritageData";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  QrCode,
  Calendar,
  AlertCircle,
  Send
} from "lucide-react";

export default function ThongTinHoTroPage() {
  const [sentMessage, setSentMessage] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSentMessage(true);
    setTimeout(() => setSentMessage(false), 4000);
  };

  return (
    <div className="overflow-x-clip">
    <div className="space-y-16 py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      {/* Title */}
      <div className="text-center max-w-4xl mx-auto space-y-4 relative">
        <img
          src="/images/kham-su/may-3.png"
          alt=""
          className="hidden md:block absolute -top-6 -left-24 lg:-left-32 w-32 opacity-85 pointer-events-none select-none animate-cloud-float drop-shadow-sm"
        />
        <img
          src="/images/kham-su/may-5.png"
          alt=""
          className="hidden md:block absolute -top-4 -right-20 lg:-right-28 w-32 opacity-85 pointer-events-none select-none animate-cloud-reverse drop-shadow-sm"
        />
        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#60276F] bg-[#60276F]/10 px-3.5 py-1 rounded-full">
          <HelpCircle className="w-4 h-4 text-[#60276F]" />
          Trung Tâm Hỗ Trợ Khách Tham Quan
        </span>
        <h1 className="font-serif font-black text-3xl sm:text-[44px] leading-tight text-stone-900 tracking-tight">
          Thông Tin & Hỗ Trợ Du Khách
        </h1>
        <p className="text-base sm:text-[17px] text-stone-600 leading-relaxed max-w-[860px] mx-auto [text-wrap:balance]">
          Tất cả thông tin về đơn vị vận hành, hướng dẫn đặt vé, hướng dẫn sử dụng vé điện tử QR, bảng giờ mở cửa và nội quy tham quan di tích Huế.
        </p>
      </div>

      {/* Grid: Company Intro & Contact */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Intro */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-[#60276F]/15 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#60276F] uppercase tracking-widest">
              Đơn Vị Xây Dựng & Vận Hành
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900">
              {COMPANY_INFO.name}
            </h2>
            <div className="text-sm text-[#60276F] font-semibold">
              Bộ nhận diện thương hiệu: "{COMPANY_INFO.brand}"
            </div>
          </div>

          <p className="text-[15px] sm:text-base text-stone-600 leading-relaxed">
            {COMPANY_INFO.aboutMission}
          </p>

          <div className="pt-2">
            <a
              href={COMPANY_INFO.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#60276F] hover:bg-[#4B1D57] text-white font-bold text-xs transition-colors shadow-sm"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Theo dõi Fanpage chính thức</span>
            </a>
          </div>
        </div>

        {/* Contact info cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#60276F] text-white rounded-3xl p-8 shadow-xl border border-[#FCCCB7]/25 space-y-5">
            <h3 className="font-serif font-bold text-xl text-[#FDFBF7] border-b border-white/15 pb-3">
              Thông Tin Liên Hệ
            </h3>
            <p className="text-sm text-white/85 leading-relaxed">
              Nếu bạn cần tìm hiểu thêm về thông tin di tích, hành trình tham quan, quy trình đặt vé vui lòng liên hệ với chúng tôi qua các kênh dưới đây.
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FCCCB7] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-white/70">Trụ sở chính:</div>
                  <div className="font-semibold text-white mt-0.5">{COMPANY_INFO.address}</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#FCCCB7] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-white/70">Đường dây nóng hỗ trợ (Hotline):</div>
                  <a href={`tel:${COMPANY_INFO.hotline}`} className="font-semibold text-white mt-0.5">
                    {COMPANY_INFO.hotline}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#FCCCB7] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-white/70">Hòm thư điện tử:</div>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold text-white mt-0.5">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick contact form */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-[#60276F]/15 space-y-4">
            <h4 className="font-serif font-bold text-base text-stone-900">
              Gửi tin nhắn cho chúng tôi
            </h4>
            {sentMessage ? (
              <div className="p-4 bg-[#60276F]/10 text-[#60276F] rounded-xl text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#60276F]" />
                Tin nhắn của bạn đã được gửi thành công! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 text-sm">
                <input
                  type="text"
                  required
                  placeholder="Họ và tên của bạn"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#60276F]/40"
                />
                <input
                  type="email"
                  required
                  placeholder="Email của bạn"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#60276F]/40"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Nội dung cần hỗ trợ (đặt vé, lộ trình, dịch vụ,...)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#60276F]/40 resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#60276F] hover:bg-[#4B1D57] text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5 text-[#FCCCB7]" />
                  <span>Gửi tin nhắn</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Booking Guide & QR Usage */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        <img
          src="/images/kham-su/may-2.png"
          alt=""
          className="hidden xl:block absolute -top-10 -left-28 2xl:-left-36 w-32 opacity-80 pointer-events-none select-none animate-cloud-float drop-shadow-sm"
        />
        <img
          src="/images/kham-su/may-6.png"
          alt=""
          className="hidden xl:block absolute -bottom-10 -right-28 2xl:-right-36 w-32 opacity-80 pointer-events-none select-none animate-cloud-reverse drop-shadow-sm"
        />
        {/* 5-step booking */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#60276F]/15 space-y-4">
          <div className="flex items-center gap-2.5 text-[#60276F] border-b border-stone-100 pb-3">
            <CheckCircle2 className="w-5 h-5 text-[#60276F]" />
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Hướng Dẫn Đặt Vé & Thanh Toán
            </h3>
          </div>
          <p className="text-sm text-stone-600 leading-relaxed">
            Chỉ với một vài thao tác, bạn có thể lựa chọn điểm đến, loại vé và hoàn tất thông tin đặt vé ngay trên website.
          </p>
          <div className="space-y-3 text-sm text-stone-600 leading-relaxed">
            <div><strong>Bước 1. Lựa chọn vé tham quan.</strong> Truy cập mục Vé tham quan, lựa chọn vé đơn điểm hoặc vé theo tuyến phù hợp với hành trình của bạn.</div>
            <div><strong>Bước 2. Chọn ngày và số lượng vé.</strong> Chọn ngày dự kiến tham quan, số lượng vé người lớn và trẻ em theo quy định áp dụng.</div>
            <div><strong>Bước 3. Nhập thông tin người đặt vé.</strong> Điền họ tên, số điện thoại và email để nhận thông tin xác nhận đặt vé.</div>
            <div><strong>Bước 4. Kiểm tra và thanh toán.</strong> Kiểm tra lại điểm tham quan, ngày sử dụng, số lượng vé và tổng chi phí. Sau đó thực hiện thanh toán theo phương thức được website hỗ trợ.</div>
            <div><strong>Bước 5. Nhận vé điện tử.</strong> Sau khi đơn hàng được xác nhận, vé điện tử sẽ được gửi đến địa chỉ email đã đăng ký hoặc hiển thị tại mục quản lý đơn đặt vé.</div>
          </div>
          <div className="p-3 bg-[#60276F]/[0.05] rounded-xl border border-[#60276F]/15 text-xs font-semibold text-[#60276F]">
            Lưu ý: đây là quy trình thanh toán mô phỏng.
          </div>
        </div>

        {/* QR Usage Guide */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#60276F]/15 space-y-4">
          <div className="flex items-center gap-2.5 text-[#60276F] border-b border-stone-100 pb-3">
            <QrCode className="w-5 h-5 text-[#60276F]" />
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Hướng Dẫn Sử Dụng Vé Điện Tử
            </h3>
          </div>
          <div className="space-y-3 text-sm text-stone-600 leading-relaxed">
            <div><strong>Nhận vé:</strong> Kiểm tra email hoặc mục quản lý đơn hàng sau khi đặt vé thành công.</div>
            <div><strong>Kiểm tra thông tin:</strong> Đối chiếu mã vé, tên người đặt, địa điểm và ngày sử dụng.</div>
            <div><strong>Chuẩn bị mã QR:</strong> Mở vé điện tử trên điện thoại hoặc chuẩn bị bản in nếu cần.</div>
            <div><strong>Xuất trình vé:</strong> Đưa mã QR cho nhân viên tại điểm kiểm soát vé để kiểm tra và xác nhận.</div>
            <div><strong>Hoàn tất vào cổng:</strong> Thực hiện theo hướng dẫn của nhân viên tại điểm tham quan.</div>
          </div>
        </div>
      </div>

      {/* Opening Hours & 10 Regulations */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-[#60276F]/15 space-y-8 relative">
        <img
          src="/images/kham-su/may-1.png"
          alt=""
          className="hidden md:block absolute -top-10 -right-6 w-32 opacity-80 pointer-events-none select-none animate-cloud-float drop-shadow-sm"
        />
        <div>
          <span className="text-xs font-bold text-[#60276F] uppercase tracking-widest">
            Quy Định Chung
          </span>
          <h2 className="font-serif font-black text-2xl sm:text-3xl text-stone-900 mt-1">
            Thời Gian Mở Cửa & 10 Điều Nội Quy Tham Quan
          </h2>
        </div>

        {/* Hours Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#60276F]/15">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#60276F]/[0.06] text-[#60276F] font-bold">
              <tr>
                <th className="px-5 py-3.5">Thời gian</th>
                <th className="px-5 py-3.5">Giờ bán vé</th>
                <th className="px-5 py-3.5">Giờ kết thúc tham quan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-700">
              <tr className="bg-white">
                <td className="px-5 py-3.5 font-semibold">Mùa hè (16/03–15/10)</td>
                <td className="px-5 py-3.5">06:30–17:30</td>
                <td className="px-5 py-3.5">18:30</td>
              </tr>
              <tr className="bg-stone-50/50">
                <td className="px-5 py-3.5 font-semibold">Mùa đông (16/10–15/03)</td>
                <td className="px-5 py-3.5">07:00–17:00</td>
                <td className="px-5 py-3.5">18:00</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 10 Regulations Full */}
        <div className="space-y-3">
          <h3 className="font-serif font-bold text-lg text-stone-900 border-l-4 border-[#60276F] pl-3">
            Nội quy tham quan di tích:
          </h3>
          <ol className="space-y-2.5 text-sm text-stone-600 leading-relaxed list-decimal list-inside">
            {COMPANY_INFO.rules.map((rule, idx) => (
              <li key={idx} className="bg-stone-50 p-3 rounded-xl border border-stone-100">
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

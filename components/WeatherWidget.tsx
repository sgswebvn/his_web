"use client";

import React, { useMemo } from "react";
import { CloudSun, Sun, CloudRain, Wind, Thermometer } from "lucide-react";

interface WeatherWidgetProps {
  selectedDate: string;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ selectedDate }) => {
  const weatherInfo = useMemo(() => {
    if (!selectedDate) {
      return {
        temp: "27°C",
        status: "Trời nắng ráo, dịu mát",
        icon: Sun,
        humidity: "72%",
        recommendation: "Thời tiết rất thích hợp để dạo bộ tham quan Đại Nội và các lăng tẩm hoàng gia.",
        color: "text-amber-500"
      };
    }

    const d = new Date(selectedDate);
    const day = d.getDate();
    const month = d.getMonth() + 1;

    // Simulate realistic Hue weather based on seasonality
    // Hue rainy season is typically Oct - Jan, sunny Feb - Aug
    if (month >= 10 || month <= 1) {
      const isRainyDay = day % 3 === 0;
      if (isRainyDay) {
        return {
          temp: "22°C - 24°C",
          status: "Mưa phùn nhẹ đặc trưng Cố Đô",
          icon: CloudRain,
          humidity: "88%",
          recommendation: "Mang theo ô/dù che mưa. Cảnh sắc hoàng cung dưới mưa Huế mang nét trầm mặc rất thơ mộng.",
          color: "text-blue-500"
        };
      } else {
        return {
          temp: "23°C - 25°C",
          status: "Trời mát mẻ, nhiều mây dịu nhẹ",
          icon: CloudSun,
          humidity: "78%",
          recommendation: "Thời tiết lý tưởng, không bị gắt nắng, rất thuận lợi để tham quan ngoài trời.",
          color: "text-emerald-500"
        };
      }
    } else {
      return {
        temp: "28°C - 32°C",
        status: "Nắng vàng rực rỡ, trời trong xanh",
        icon: Sun,
        humidity: "65%",
        recommendation: "Nên mang nón lá, kem chống nắng và đi sớm buổi sáng để chụp ảnh tuyệt đẹp.",
        color: "text-amber-500"
      };
    }
  }, [selectedDate]);

  const IconComponent = weatherInfo.icon;

  return (
    <div className="h-full bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 text-sm text-stone-700 shadow-sm transition-all flex flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-white/90 border border-amber-200/70 flex items-center justify-center flex-shrink-0 shadow-xs mt-0.5">
            <IconComponent className={`w-6 h-6 ${weatherInfo.color}`} />
          </div>
          <div className="space-y-1 min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 leading-tight">
              Dự báo thời tiết Huế
            </div>
            <div className="font-semibold text-[15px] text-stone-800 leading-snug [text-wrap:balance]">
              {weatherInfo.status}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 font-bold text-xs text-amber-800 bg-amber-100/90 px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0">
          <Thermometer className="w-3.5 h-3.5 text-amber-700" />
          <span>{weatherInfo.temp}</span>
        </div>
      </div>
      <p className="text-[13px] leading-relaxed text-stone-600 pt-2.5 border-t border-amber-200/60">
        💡 {weatherInfo.recommendation} (Độ ẩm: {weatherInfo.humidity})
      </p>
    </div>
  );
};


"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileBookingApp } from "./MobileBookingApp";

export const ResponsiveViewContainer: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const pathname = usePathname();
  const router = useRouter();
  // Trên điện thoại (< md): mặc định khi vào trang chủ "/" sẽ mở giao diện đặt vé nhanh MobileBookingApp.
  // Khi người dùng mở menu trên MobileBookingApp để sang Trang chủ hoặc các trang khác, chuyển sang chế độ "portal" đầy đủ.
  const [mobileMode, setMobileMode] = useState<"booking" | "portal">(() =>
    pathname === "/" ? "booking" : "portal"
  );

  useEffect(() => {
    if (pathname !== "/") {
      setMobileMode("portal");
    }
  }, [pathname]);

  const handleNavigatePortal = (href: string) => {
    setMobileMode("portal");
    if (pathname !== href) {
      router.push(href);
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const showMobileBooking = mobileMode === "booking";

  return (
    <>
      {/* Mobile First-Screen Booking App (chỉ hiện trên < md khi đang ở chế độ booking) */}
      {showMobileBooking && (
        <div className="mobile-only-app md:hidden">
          <MobileBookingApp onNavigatePortal={handleNavigatePortal} />
        </div>
      )}

      {/* Full Responsive Portal (luôn hiện trên Desktop md+, và hiện trên Mobile khi chọn xem các trang từ menu) */}
      <div
        className={`desktop-only-view min-h-screen flex-col bg-[#fbf7ee] ${
          showMobileBooking ? "hidden md:flex" : "flex"
        }`}
      >
        <Header />
        <main className={`flex-1 ${pathname !== "/" ? "pt-20 md:pt-24" : ""}`}>
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
};


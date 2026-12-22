import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa6";
import { SiteHeader } from "@/components/organisms/SiteHeader";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { whatsappUrl } from "@/utils/whatsapp";

export function MarketingLayout() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const sectionId = decodeURIComponent(location.hash.slice(1));
    const frameId = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [location.pathname, location.hash]);

  return (
    <>
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
      <a
        className="chat-button"
        href={whatsappUrl || "#book"}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Bimba on WhatsApp"
      >
        <FaWhatsapp size={28} aria-hidden="true" />
        <span>Chat with us</span>
      </a>
    </>
  );
}

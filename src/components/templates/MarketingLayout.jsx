import { Outlet } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/organisms/SiteHeader";
import { SiteFooter } from "@/components/organisms/SiteFooter";
export function MarketingLayout() {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
  return (
    <>
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
      <a
        className="chat-button"
        href={whatsappNumber ? `https://wa.me/${whatsappNumber}` : "#book"}
        aria-label="Chat with Bimba on WhatsApp"
      >
        <MessageCircle size={22} aria-hidden="true" />
        <span>Chat with us</span>
      </a>
    </>
  );
}

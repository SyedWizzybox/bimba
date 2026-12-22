import { Routes, Route } from "react-router-dom";
import { MarketingLayout } from "@/components/templates/MarketingLayout";
import { HomePage } from "@/pages/HomePage";
import { ServiceDetailsPage } from "@/pages/ServiceDetailsPage";
import { ServicesPage } from "@/pages/ServicesPage";
export default function App() {
  return (
    <Routes>
      <Route element={<MarketingLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailsPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
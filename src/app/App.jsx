import { Routes, Route } from "react-router-dom";
import { MarketingLayout } from "@/components/templates/MarketingLayout";
import { HomePage } from "@/pages/HomePage";
export default function App() {
  return (
    <Routes>
      <Route element={<MarketingLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./styles/index.css";
import "./styles/base.css";
import "./styles/sections/header.css";
import "./styles/sections/hero.css";
import "./styles/sections/marquee.css";
import "./styles/sections/services.css";
import "./styles/sections/benefits.css";
import "./styles/sections/why-bimba.css";
import "./styles/sections/numerology.css";
import "./styles/sections/pricing.css";
import "./styles/sections/gallery.css";
import "./styles/sections/events.css";
import "./styles/sections/testimonials.css";
import "./styles/sections/about-process.css";
import "./styles/sections/faq.css";
import "./styles/sections/booking.css";
import "./styles/sections/newsletter.css";
import "./styles/sections/footer.css";
import "./styles/responsive.css";
import "./styles/theme-overrides.css";
import "./styles/shared-overrides.css";
import App from "./app/App.jsx";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
);
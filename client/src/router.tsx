import { createBrowserRouter } from "react-router";
import { CatalogPage } from "./pages/CatalogPage";
import { CompletePage } from "./pages/CompletePage";
import { KioskPage } from "./pages/KioskPage";
import { PaymentPage } from "./pages/PaymentPage";
import { WelcomePage } from "./pages/WelcomePage";

export const router = createBrowserRouter([
  { path: "/", element: <WelcomePage /> },
  { path: "/kiosk", element: <KioskPage /> },
  { path: "/catalog", element: <CatalogPage /> },
  { path: "/payment", element: <PaymentPage /> },
  { path: "/complete", element: <CompletePage /> },
]);

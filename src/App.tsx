import { Suspense } from "react";
import { lazyWithRetry } from "@/lib/lazyWithRetry";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { LanguageProvider } from "@/hooks/useLanguage";
import { CartProvider } from "@/hooks/useCart";
import { WishlistProvider } from "@/hooks/useWishlist";
import { ThemeProvider } from "@/hooks/useTheme";
import { AuthProvider } from "@/hooks/useAuth";
import { EditModeProvider } from "@/hooks/useEditMode";
import { useEditMode } from "@/hooks/useEditMode";
import { SiteContentProvider } from "@/hooks/useSiteContent";
import { SystemSettingsProvider } from "@/hooks/useSystemSettings";
import { TelegramProvider } from "@/hooks/useTelegram";
import { TelegramShell } from "@/components/telegram/TelegramShell";
import { ThemeLoader } from "@/components/ThemeLoader";
import { ScrollToTop } from "@/components/ScrollToTop";

// Eager: home page (LCP critical)
import StudioHome from "./StudioHome";

const ThankYou = lazyWithRetry(() => import("./pages/ThankYou"));
const EditModeToggle = lazyWithRetry(() => import("@/components/EditModeToggle").then((m) => ({ default: m.EditModeToggle })));
const EditorPanel = lazyWithRetry(() => import("@/components/editor/EditorPanel").then((m) => ({ default: m.EditorPanel })));
const ProtectedRoute = lazyWithRetry(() => import("@/components/admin/ProtectedRoute").then((m) => ({ default: m.ProtectedRoute })));

// Lazy: admin pages (only loaded for admins)
const AdminLayout = lazyWithRetry(() => import("./pages/admin/AdminLayout"));
const AdminAuth = lazyWithRetry(() => import("./pages/admin/Auth"));
const Dashboard = lazyWithRetry(() => import("./pages/admin/Dashboard"));
const Orders = lazyWithRetry(() => import("./pages/admin/Orders"));
const Categories = lazyWithRetry(() => import("./pages/admin/Categories"));
const Sections = lazyWithRetry(() => import("./pages/admin/Sections"));
const ProductsNew = lazyWithRetry(() => import("./pages/admin/ProductsNew"));
const FurnitureAdmin = lazyWithRetry(() => import("./pages/admin/Furniture"));
const Customers = lazyWithRetry(() => import("./pages/admin/Customers"));
const SiteContent = lazyWithRetry(() => import("./pages/admin/SiteContent"));
const Messages = lazyWithRetry(() => import("./pages/admin/Messages"));
const Admins = lazyWithRetry(() => import("./pages/admin/Admins"));
const Settings = lazyWithRetry(() => import("./pages/admin/Settings"));
const SystemSettings = lazyWithRetry(() => import("./pages/admin/SystemSettings"));
const Themes = lazyWithRetry(() => import("./pages/admin/Themes"));
const CheckoutFormSettings = lazyWithRetry(() => import("./pages/admin/CheckoutFormSettings"));
const PromoTilesAdmin = lazyWithRetry(() => import("./pages/admin/PromoTiles"));
const SetsAdmin = lazyWithRetry(() => import("./pages/admin/Sets"));
const BranchesAdmin = lazyWithRetry(() => import("./pages/admin/Branches"));
const LanguagesAdmin = lazyWithRetry(() => import("./pages/admin/Languages"));
const HeroSlidesAdmin = lazyWithRetry(() => import("./pages/admin/HeroSlides"));


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 daqiqa cache — sahifa o'tganda qayta yuklamaydi
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      retry: 1,
    },
  },
});

const RouteFallback = () => (
  <div className="min-h-[40vh] flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
  </div>
);

// Saved shop URLs now enter the apartment studio without losing referral parameters.
function StudioRedirect() {
  const { pathname, search } = useLocation();
  const path = pathname.toLowerCase().replace(/\/+$/, "");
  if (path === "/materials") return <Navigate replace to={{ pathname: "/catalog", search }} />;
  const anchor =
    ["/contact", "/about", "/faq"].includes(path) ? "#contact" : "#apartments";
  return <Navigate replace to={{ pathname: "/", search, hash: anchor }} />;
}

// Studio anchors live inside its shadow root. The document-level scroll
// handler cannot see them and would reset a redirect to the top of the page.
function RouteScroll() {
  const { pathname, hash } = useLocation();
  return (pathname === "/" || pathname === "/catalog") && hash ? null : <ScrollToTop />;
}

const AdminEditorTools = () => {
  const { canEdit } = useEditMode();
  if (!canEdit) return null;

  return (
    <Suspense fallback={null}>
      <EditModeToggle />
      <EditorPanel />
    </Suspense>
  );
};

function StudioPage({ catalog = false }: { catalog?: boolean }) {
  const { hash, search } = useLocation();
  if (!catalog && (hash === "#materials" || hash === "#color-demo")) {
    return <Navigate replace to={{ pathname: "/catalog", search }} />;
  }
  return (
    <TelegramShell>
      <>
        <StudioHome catalog={catalog} />
        <AdminEditorTools />
      </>
    </TelegramShell>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <ThemeLoader>
        <SystemSettingsProvider>
          <LanguageProvider>
            <CartProvider>
            <WishlistProvider>
              <AuthProvider>
                <SiteContentProvider>
                  <EditModeProvider>
                  <TooltipProvider>
                    <Toaster />
                    <Sonner />
                    <BrowserRouter>
                      <TelegramProvider>
                      <RouteScroll />
                      <Suspense fallback={<RouteFallback />}>
                      <Routes>
                        {/* Admin Auth */}
                        <Route path="/admin/auth" element={<AdminAuth />} />
                        
                        {/* Admin Routes */}
                        <Route path="/admin" element={<AdminLayout />}>
                          <Route index element={
                            <ProtectedRoute module="dashboard">
                              <Dashboard />
                            </ProtectedRoute>
                          } />
                          <Route path="orders" element={
                            <ProtectedRoute module="orders">
                              <Orders />
                            </ProtectedRoute>
                          } />
                          <Route path="categories" element={
                            <ProtectedRoute module="categories">
                              <Categories />
                            </ProtectedRoute>
                          } />
                          <Route path="sections" element={
                            <ProtectedRoute module="categories">
                              <Sections />
                            </ProtectedRoute>
                          } />
                          <Route path="products" element={
                            <ProtectedRoute module="products">
                              <ProductsNew />
                            </ProtectedRoute>
                          } />
                          <Route path="materials" element={
                            <ProtectedRoute module="products">
                              <ProductsNew scope="materials" />
                            </ProtectedRoute>
                          } />
                          <Route path="furniture" element={
                            <ProtectedRoute module="products">
                              <FurnitureAdmin />
                            </ProtectedRoute>
                          } />
                          <Route path="customers" element={
                            <ProtectedRoute module="customers">
                              <Customers />
                            </ProtectedRoute>
                          } />
                          <Route path="settings" element={
                            <ProtectedRoute module="telegram">
                              <Settings />
                            </ProtectedRoute>
                          } />
                          <Route path="checkout-form" element={
                            <ProtectedRoute module="siteContent">
                              <CheckoutFormSettings />
                            </ProtectedRoute>
                          } />
                          <Route path="promo-tiles" element={
                            <ProtectedRoute module="siteContent">
                              <PromoTilesAdmin />
                            </ProtectedRoute>
                          } />
                          <Route path="sets" element={
                            <ProtectedRoute module="siteContent">
                              <SetsAdmin />
                            </ProtectedRoute>
                          } />
                          <Route path="languages" element={
                            <ProtectedRoute module="languages">
                              <LanguagesAdmin />
                            </ProtectedRoute>
                          } />
                          <Route path="hero-slides" element={
                            <ProtectedRoute module="siteContent">
                              <HeroSlidesAdmin />
                            </ProtectedRoute>
                          } />
                          <Route path="branches" element={
                            <ProtectedRoute module="siteContent">
                              <BranchesAdmin />
                            </ProtectedRoute>
                          } />
                          <Route path="system" element={
                            <ProtectedRoute module="systemSettings">
                              <SystemSettings />
                            </ProtectedRoute>
                          } />
                          <Route path="themes" element={
                            <ProtectedRoute module="siteContent">
                              <Themes />
                            </ProtectedRoute>
                          } />
                          <Route path="site-content" element={
                            <ProtectedRoute module="siteContent">
                              <SiteContent />
                            </ProtectedRoute>
                          } />
                          <Route path="messages" element={
                            <ProtectedRoute module="siteContent">
                              <Messages />
                            </ProtectedRoute>
                          } />
                          <Route path="admins" element={
                            <ProtectedRoute module="admins">
                              <Admins />
                            </ProtectedRoute>
                          } />
                        </Route>
                      
                      <Route path="/" element={<StudioPage />} />
                      <Route path="/catalog" element={<StudioPage catalog />} />
                      <Route path="/thank-you" element={<TelegramShell><ThankYou /></TelegramShell>} />
                      <Route path="*" element={<StudioRedirect />} />
                      </Routes>
                      </Suspense>
                      </TelegramProvider>
                    </BrowserRouter>
                  </TooltipProvider>
                  </EditModeProvider>
                </SiteContentProvider>
              </AuthProvider>
            </WishlistProvider>
            </CartProvider>
          </LanguageProvider>
        </SystemSettingsProvider>
      </ThemeLoader>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;

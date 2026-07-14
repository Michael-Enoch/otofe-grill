import { lazy, Suspense } from "react";
import type { ReactNode } from "react";
import { createHashRouter, Navigate, RouterProvider, useParams } from "react-router";
import { ShopProvider } from "./context/ShopContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Layout } from "./components/Layout";
import { Toaster } from "./components/ui/sonner";
import { categoryDefinitions } from "./data/products";
import { getMenuItemById } from "./services/productService";
import "../styles/fonts.css";

const HomePage = lazy(() =>
  import("./components/pages/HomePage").then((module) => ({ default: module.HomePage }))
);
const MenuPage = lazy(() =>
  import("./components/pages/ShopPage").then((module) => ({ default: module.MenuPage }))
);
const MenuItemDetailPage = lazy(() =>
  import("./components/pages/ProductDetailPage").then((module) => ({
    default: module.MenuItemDetailPage,
  }))
);
const AboutPage = lazy(() =>
  import("./components/pages/AboutPage").then((module) => ({ default: module.AboutPage }))
);

function PageSkeleton() {
  return (
    <div className="min-h-screen bg-background pt-16 md:pt-20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 h-10 w-56 animate-pulse bg-muted" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="space-y-3">
              <div className="aspect-4/5 animate-pulse bg-muted" />
              <div className="h-3 w-2/5 animate-pulse bg-muted" />
              <div className="h-5 w-4/5 animate-pulse bg-muted" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LazyPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageSkeleton />}>{children}</Suspense>;
}

function MenuItemRoute() {
  const { slug } = useParams<{ slug: string }>();
  return (
    <LazyPage>
      <MenuItemDetailPage key={slug} />
    </LazyPage>
  );
}

function LegacyProductRoute() {
  const { id } = useParams<{ id: string }>();
  const numericId = Number(id);
  const item = Number.isInteger(numericId) ? getMenuItemById(numericId) : undefined;
  return <Navigate to={item ? `/menu-item/${item.slug}` : "/menu-item/not-found"} replace />;
}

function LegacyShopRoute() {
  const { category } = useParams<{ category?: string }>();
  if (!category) return <Navigate to="/menu" replace />;
  const decoded = decodeURIComponent(category).toLowerCase();
  const definition = categoryDefinitions.find(
    (entry) => entry.label.toLowerCase() === decoded || entry.slug === decoded
  );
  return <Navigate to={definition ? `/menu/${definition.slug}` : "/menu"} replace />;
}

const router = createHashRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <LazyPage><HomePage /></LazyPage> },
      { path: "menu", element: <LazyPage><MenuPage /></LazyPage> },
      { path: "menu/:categorySlug", element: <LazyPage><MenuPage /></LazyPage> },
      { path: "menu-item/:slug", element: <MenuItemRoute /> },
      { path: "about", element: <LazyPage><AboutPage /></LazyPage> },
      { path: "shop", element: <LegacyShopRoute /> },
      { path: "shop/:category", element: <LegacyShopRoute /> },
      { path: "product/:id", element: <LegacyProductRoute /> },
      { path: "*", element: <Navigate to="/menu-item/not-found" replace /> },
    ],
  },
]);

export default function App() {
  return (
    <ErrorBoundary>
      <ShopProvider>
        <RouterProvider router={router} />
        <Toaster />
      </ShopProvider>
    </ErrorBoundary>
  );
}

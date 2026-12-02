import React, { useCallback, useEffect, useState } from 'react';
import { BootstrapData, CartItem, Lang, PageRoute, ProductItem } from './types';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import {
  AboutPage,
  ActivitiesPage,
  PathwayPage,
  ProjectsPage,
  ResultsPage,
  PartnersPage,
  MediaPage,
  RubricsPage,
  ShopPage,
  SupportHubPage,
  ContactPage,
} from './components/SubPages';
import { AdminPanel } from './components/AdminPanel';
import { DonateModal } from './components/DonateModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('az');
  const [route, setRoute] = useState<PageRoute>('home');
  const [subTarget, setSubTarget] = useState<string | undefined>(undefined);
  const [data, setData] = useState<BootstrapData | null>(null);
  const [donateOpen, setDonateOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  const fetchBootstrap = useCallback(async () => {
    try {
      const res = await fetch('/api/bootstrap');
      if (res.ok) {
        const json = (await res.json()) as BootstrapData;
        setData(json);
      }
    } catch (err) {
      console.error('Bootstrap error:', err);
    }
  }, []);

  useEffect(() => {
    fetchBootstrap();
  }, [fetchBootstrap]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const navigate = (nextRoute: PageRoute, nextSub?: string) => {
    setRoute(nextRoute);
    setSubTarget(nextSub);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) => (c.product.id === product.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.product.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const removeCartItem = (id: string) => {
    setCart((prev) => prev.filter((c) => c.product.id !== id));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-3">
          <img src="/images/logo.png" alt="Ümid Yeri" className="h-16 w-auto animate-pulse" />
          <span className="text-xs font-medium text-zinc-500">Yüklənir...</span>
        </div>
      </div>
    );
  }

  const sharedProps = {
    lang,
    data,
    subTarget,
    navigate,
    onOpenDonate: () => setDonateOpen(true),
    onAddToCart: handleAddToCart,
    onRefreshData: fetchBootstrap,
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900">
      <CustomCursor />

      <Header
        lang={lang}
        setLang={setLang}
        route={route}
        navigate={navigate}
        onOpenDonate={() => setDonateOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        cartCount={cartCount}
        data={data}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeView
            lang={lang}
            data={data}
            navigate={navigate}
            onOpenDonate={() => setDonateOpen(true)}
            onAddToCart={handleAddToCart}
          />
        )}
        {route === 'about' && <AboutPage {...sharedProps} />}
        {route === 'activities' && <ActivitiesPage {...sharedProps} />}
        {route === 'pathway' && <PathwayPage {...sharedProps} />}
        {route === 'projects' && <ProjectsPage {...sharedProps} />}
        {route === 'results' && <ResultsPage {...sharedProps} />}
        {route === 'partners' && <PartnersPage {...sharedProps} />}
        {route === 'media' && <MediaPage {...sharedProps} />}
        {route === 'rubrics' && <RubricsPage {...sharedProps} />}
        {route === 'shop' && <ShopPage {...sharedProps} onOpenCart={() => setCartOpen(true)} />}
        {route === 'support' && <SupportHubPage {...sharedProps} />}
        {route === 'contact' && <ContactPage {...sharedProps} />}
        {route === 'admin' && <AdminPanel onDataMutated={fetchBootstrap} />}
      </main>

      <Footer lang={lang} navigate={navigate} onOpenDonate={() => setDonateOpen(true)} />

      <DonateModal
        open={donateOpen}
        onClose={() => setDonateOpen(false)}
        lang={lang}
        onSuccess={fetchBootstrap}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lang={lang}
        cart={cart}
        updateQty={updateCartQty}
        removeItem={removeCartItem}
        clearCart={() => setCart([])}
        onOrderSuccess={fetchBootstrap}
      />
    </div>
  );
};

export default App;

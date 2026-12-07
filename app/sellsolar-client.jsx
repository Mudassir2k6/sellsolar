'use client';

import { useEffect, useState } from 'react';
import SellSolarBootShell from '@/components/SellSolarBootShell';

let cachedAppComponent = null;
let pendingAppPromise = null;

function loadSellSolarApp() {
  if (cachedAppComponent) return Promise.resolve(cachedAppComponent);
  if (!pendingAppPromise) {
    pendingAppPromise = import('@/SellSolarApp')
      .then((mod) => {
        const comp = mod?.default || mod;
        cachedAppComponent = comp;
        return comp;
      })
      .catch((err) => {
        pendingAppPromise = null;
        if (typeof window !== 'undefined') {
          try {
            const lastReload = parseInt(sessionStorage.getItem('sellsolar_chunk_reload') || '0', 10);
            if (Date.now() - lastReload > 15000) {
              sessionStorage.setItem('sellsolar_chunk_reload', String(Date.now()));
              window.location.reload();
              return new Promise(() => {});
            }
          } catch {
            window.location.reload();
            return new Promise(() => {});
          }
        }
        throw err;
      });
  }
  return pendingAppPromise;
}

if (typeof window !== 'undefined') {
  void loadSellSolarApp();
}

export default function SellSolarClient({
  initialPathname,
  initialSlug,
  initialHeading,
  initialDescription,
}) {
  const [LoadedApp, setLoadedApp] = useState(null);

  useEffect(() => {
    let mounted = true;
    if (cachedAppComponent) {
      setLoadedApp(() => cachedAppComponent);
      return;
    }
    loadSellSolarApp()
      .then((comp) => {
        if (mounted && comp) {
          setLoadedApp(() => comp);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  if (!LoadedApp) {
    return (
      <SellSolarBootShell
        heading={initialHeading}
        description={initialDescription}
      />
    );
  }

  return <LoadedApp initialPathname={initialPathname} initialSlug={initialSlug} />;
}

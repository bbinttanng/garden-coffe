import { Icon } from '../ui/Icon';
import React from 'react';
import { useModals } from '../../context/ModalContext';

export const MobileNavDrawer = ({ activePage, setActivePage }) => {
  const { isMobileNavOpen, closeMobileNav } = useModals();

  if (!isMobileNavOpen) return null;

  const links = [
    { id: 'home', label: 'Home & Cerita', icon: 'home' },
    { id: 'coffee', label: 'Specialty Coffee', icon: 'local_cafe' },
    { id: 'food', label: 'Botanical Food', icon: 'restaurant' },
    { id: 'pastry', label: 'Artisan Pastry', icon: 'bakery_dining' },
    { id: 'lokasi', label: 'Lokasi Suaka (5 Cabang)', icon: 'explore' },
    { id: 'app', label: 'Unduh Aplikasi', icon: 'smartphone' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        onClick={closeMobileNav}
        className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer */}
      <nav className="relative w-[82%] max-w-sm bg-surface shadow-2xl flex flex-col z-10 border-r border-surface-container-high animate-in slide-in-from-left duration-300">
        <div className="p-6 bg-surface-container-low border-b border-surface-container-high/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Garden Coffee Brand Mark"
              className="w-9 h-9 object-contain shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl text-primary tracking-tight leading-none">
                Garden Coffee
              </span>
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-secondary mt-1">
                &amp; Eatery
              </span>
            </div>
          </div>
          <button
            onClick={closeMobileNav}
            className="w-9 h-9 rounded-full bg-surface-container text-on-surface-variant hover:text-primary flex items-center justify-center cursor-pointer"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto space-y-2">
          {links.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  setActivePage(link.id);
                  closeMobileNav();
                }}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl font-label-lg transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary font-bold shadow-xs'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-xl">{link.icon}</span>
                  <span>{link.label}</span>
                </div>
                <Icon name="chevron_right" className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        <div className="p-6 bg-surface-container-low border-t border-surface-container-high">
          <p className="text-center font-body-sm text-[11px] text-on-surface-variant font-medium">
            Garden Coffee &amp; Eatery • Jakarta, Bandung &amp; Bali
          </p>
        </div>
      </nav>
    </div>
  );
};

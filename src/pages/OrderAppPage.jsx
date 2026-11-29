import React from 'react';
import { Icon } from '../components/ui/Icon';

export const OrderAppPage = ({ setActivePage }) => {
  return (
    <div className="flex flex-col w-full bg-background min-h-[calc(100vh-7rem)]">
      {/* Hero Section */}
      <section className="w-full pt-12 pb-8 px-6 lg:px-12 text-center max-w-5xl mx-auto">
        {/* Brand App Subtitle */}
        <span className="font-sans text-xs sm:text-sm font-bold tracking-[0.25em] text-secondary uppercase block mb-3">
          GARDEN COFFEE APP
        </span>

        {/* Main Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-primary tracking-tight leading-[1.2] mb-5">
          One click away coffee!<br />
          <span className="text-primary-container">Cepat dan mudah dengan banyak manfaat.</span>
        </h1>

        {/* Subtitle Description */}
        <p className="font-sans text-on-surface-variant text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
          Enjoy the best coffee experience, promos, and many more! Order ahead in our app and skip the queue. Isn’t easy?
        </p>

        {/* Store Download Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-12">
          {/* Google Play Store Badge */}
          <a
            href="https://play.google.com/store/apps/details?id=coffee.fore.app"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-all hover:scale-105 hover:opacity-90 shadow-sm rounded-xl inline-block"
            title="Download on Google Play Store"
          >
            <img
              src="/images/google_play_badge.png"
              alt="GET IT ON Google Play"
              className="h-11 sm:h-13 w-auto object-contain"
            />
          </a>

          {/* Apple App Store Badge */}
          <a
            href="https://apps.apple.com/id/app/fore-coffee/id1439977823"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-all hover:scale-105 hover:opacity-90 shadow-sm rounded-xl inline-block"
            title="Download on Apple App Store"
          >
            <img
              src="/images/app_store_badge.png"
              alt="Download on the App Store"
              className="h-11 sm:h-13 w-auto object-contain"
            />
          </a>
        </div>
      </section>

      {/* App Phone Mockup Showcase */}
      <section className="w-full px-4 sm:px-6 lg:px-12 pb-16 max-w-6xl mx-auto flex flex-col items-center">
        <div className="relative w-full flex items-center justify-center">
          {/* Decorative Green Accent Circle */}
          <div className="absolute w-72 sm:w-96 lg:w-[480px] aspect-square rounded-full bg-secondary-container/30 blur-3xl -z-10 pointer-events-none" />

          {/* Dual Phone Showcase Image */}
          <img
            src="/images/fore_app_mockup.png"
            alt="Fore Coffee Mobile Application Interface Mockup"
            className="w-full max-w-xl sm:max-w-2xl lg:max-w-3xl object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-[1.01]"
          />
        </div>

        {/* Value Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full mt-12 pt-10 border-t border-surface-container-high">
          <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/60 text-center flex flex-col items-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-1">
              <Icon name="local_mall" className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-primary font-sans text-base">Pick Up Tanpa Antre</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Pesan dan bayar langsung dari genggaman Anda. Ambil pesanan di outlet pilihan tanpa harus berdiri menunggu.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/60 text-center flex flex-col items-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mb-1">
              <Icon name="directions" className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-primary font-sans text-base">Delivery Cepat</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Nikmati seduhan kopi dan hidangan favorit diantar langsung ke rumah atau kantor Anda dengan kondisi terbaik.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/60 text-center flex flex-col items-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-tertiary/10 text-tertiary flex items-center justify-center mb-1">
              <Icon name="star" className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-primary font-sans text-base">Poin &amp; Promo Eksklusif</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Dapatkan cashback poin reward setiap transaksi dan tukarkan dengan berbagai voucher minuman gratis.
            </p>
          </div>
        </div>

        {/* Back to Catalog Quick Navigation */}
        <div className="mt-8 flex items-center gap-4">
          <button
            type="button"
            onClick={() => setActivePage('coffee')}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-xs font-bold transition-all cursor-pointer"
          >
            <Icon name="arrow_back" className="w-4 h-4" />
            <span>Kembali ke Menu Kopi</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePage('lokasi')}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-xs font-bold transition-all cursor-pointer shadow-sm"
          >
            <span>Lihat Cabang Terdekat</span>
            <Icon name="arrow_forward" className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Customer Center & Consumer Complaints Information */}
      <section className="w-full bg-surface-container py-12 px-6 lg:px-12 border-t border-surface-container-high mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Logo Branding */}
          <div className="md:col-span-3">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Fore Coffee Logo" className="w-10 h-10 object-contain" />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-2xl text-primary leading-tight">Fore Coffee</span>
                <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-secondary uppercase">
                  Grind The Essentials
                </span>
              </div>
            </div>
          </div>

          {/* Customer Center */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-primary font-sans text-xs sm:text-sm tracking-wider uppercase">
              Customer Center
            </h4>
            <div className="flex items-start gap-2.5 text-on-surface-variant text-xs sm:text-sm">
              <Icon name="pin_drop" className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Jl. Puspitek, Buaran, Kec. Pamulang, Kota Tangerang Selatan, Banten 15310
              </p>
            </div>
            <div className="flex items-center gap-2.5 text-on-surface-variant text-xs sm:text-sm">
              <Icon name="call" className="w-4 h-4 text-secondary shrink-0" />
              <a
                href="https://wa.me/6281211118456"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary font-semibold text-secondary transition-colors"
              >
                0812-1111-8456
              </a>
            </div>
          </div>

          {/* Consumer Complaints Service Contact Information */}
          <div className="md:col-span-5 space-y-3">
            <h4 className="font-bold text-primary font-sans text-xs sm:text-sm tracking-wider uppercase">
              Consumer Complaints Service Contact Information
            </h4>
            <p className="text-on-surface-variant text-xs sm:text-sm leading-relaxed">
              Directorate General of Consumer Protection and Trade Compliance, Ministry of Trade of the Republic of Indonesia
            </p>
            <p className="text-on-surface-variant text-xs sm:text-sm italic font-medium pt-1">
              WhatsApp Pengaduan:{' '}
              <a
                href="https://wa.me/6285311111010"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold not-italic hover:underline ml-1"
              >
                (021) 7412566
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderAppPage;

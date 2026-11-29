import React from 'react';
import { Icon } from '../ui/Icon';
import { useModals } from '../../context/ModalContext';
import { useCart } from '../../context/CartContext';

export const ItemDetailModal = ({ setActivePage }) => {
  const { isDetailOpen, selectedItem, closeItemModal, showToast } = useModals();
  const { addToCart } = useCart();

  if (!isDetailOpen || !selectedItem) return null;

  const formatRupiah = (val) => 'Rp ' + Number(val).toLocaleString('id-ID');

  return (
    <div className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-md flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={closeItemModal} className="fixed inset-0" />

      <div className="relative bg-surface rounded-3xl max-w-2xl w-full p-6 lg:p-8 botanical-modal-shadow border border-surface-container-high max-h-[92vh] overflow-y-auto z-10 animate-in zoom-in-95 duration-200">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Image */}
          <div className="md:col-span-5 relative rounded-2xl overflow-hidden bg-surface-container-high aspect-square md:aspect-auto">
            <img
              src={selectedItem.image}
              alt={selectedItem.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Config */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-secondary uppercase tracking-widest font-bold text-xs">
                  {selectedItem.subcategory || selectedItem.origin || selectedItem.category}
                </span>
                <button
                  type="button"
                  onClick={closeItemModal}
                  className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-highest text-on-surface-variant hover:text-primary flex items-center justify-center cursor-pointer"
                  title="Tutup Modal"
                >
                  <Icon name="close" className="w-4 h-4" />
                </button>
              </div>

              <h3 className="font-headline-sm text-headline-sm font-serif text-primary mt-1">
                {selectedItem.name}
              </h3>

              <p className="font-title-lg text-2xl font-serif font-bold text-primary mt-1">
                {formatRupiah(selectedItem.price)}
              </p>

              <p className="font-body-sm text-body-sm text-on-surface-variant mt-3 leading-relaxed">
                {selectedItem.description}
              </p>
            </div>

            {/* Bottom Modal Actions */}
            <div className="pt-4 border-t border-surface-container-high flex items-center gap-3">
              <button
                type="button"
                onClick={closeItemModal}
                className="px-5 py-3 rounded-xl bg-surface-container hover:bg-surface-container-highest text-on-surface font-label-md font-bold text-xs transition-all cursor-pointer"
              >
                Tutup Menu
              </button>
              <button
                type="button"
                onClick={() => {
                  closeItemModal();
                  if (setActivePage) {
                    setActivePage('app');
                  } else {
                    window.location.hash = 'app';
                  }
                }}
                className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md font-bold text-xs shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Icon name="shopping_bag" className="w-4 h-4 text-primary-fixed" />
                <span>Pesan Sekarang</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

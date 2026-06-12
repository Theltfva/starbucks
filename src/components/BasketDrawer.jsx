import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromBasket, updateQuantity, clearBasket } from '../redux/slice/basketSlice';
import { Link } from 'react-router';
import { 
  selectBasketItems, 
  selectBasketTotalItems, 
  selectBasketTotalPrice,
  selectIsBasketEmpty 
} from '../redux/slice/basketSlice';
const BasketDrawer = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const items = useSelector(selectBasketItems);
  const totalItems = useSelector(selectBasketTotalItems);
  const totalPrice = useSelector(selectBasketTotalPrice);
  const isEmpty = useSelector(selectIsBasketEmpty);
  if (!isOpen) return null;
  return (
    <>
      <div className="fixed inset-0 bg-gray-900 bg-opacity-30 z-50" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl z-60 overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <h2 className="text-2xl font-bold">Səbətiniz ({totalItems})</h2>
          <button onClick={onClose} className="text-3xl hover:text-red-600">×</button>
        </div>
        <div className="p-6 space-y-6">
          {!isEmpty && (
            <button
              onClick={() => dispatch(clearBasket())}
              className="w-full py-3 border border-red-600 text-red-600 rounded-full font-medium hover:bg-red-50"
            >
              Səbəti təmizlə
            </button>
          )}

          {isEmpty ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">Səbət boşdur</p>
              <Link to="/menu" onClick={onClose} className="text-[#00754a] underline mt-4 block">
                Alış-verişə davam et
              </Link>
            </div>
          ) : (
            items.map((item, i) => (
              <div key={i} className="flex gap-4 pb-6 border-b last:border-0">
                <img src={item.img} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.selectedSize}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <button onClick={() => dispatch(updateQuantity({ ...item, quantity: item.quantity - 1 }))}
                      className="w-9 h-9 rounded-full border border-[#00754a] text-[#00754a] hover:bg-green-50">-</button>
                    <span className="w-10 text-center font-bold">{item.quantity}</span>
                    <button onClick={() => dispatch(updateQuantity({ ...item, quantity: item.quantity + 1 }))}
                      className="w-9 h-9 rounded-full bg-[#00754a] text-white">+</button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">${(item.price || 5.50).toFixed(2)}</p>
                  <button onClick={() => dispatch(removeFromBasket(item))} className="text-red-500 text-sm">Sil</button>
                </div>
              </div>
            ))
          )}
        </div>

        {!isEmpty && (
          <div className="border-t p-6 bg-gray-50 sticky bottom-0">
            <div className="flex justify-between text-xl font-bold mb-6">
              <span>Cəmi</span>
              <span className="text-[#00754a]">${totalPrice.toFixed(2)}</span>
            </div>
            <button className="w-full bg-[#00754a] text-white py-4 rounded-full text-lg font-bold">
              Sifarişi tamamla
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default BasketDrawer;
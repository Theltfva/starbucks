import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { CiCoffeeCup } from 'react-icons/ci';
import { addToBasket } from '../redux/slice/basketSlice';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const products = useSelector((state) => state.product.data);
  const product = products.find(p => p.id === Number(id));
const dispatch = useDispatch();
  if (!product || !product.sizes || product.sizes.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-2xl text-gray-600">Məhsul tapılmadı</p>
      </div>
    );
  }
  const defaultSize = product.sizes.find(s => s.size === "Grande") || product.sizes[0];
  const [selectedSize, setSelectedSize] = useState(defaultSize.size);
  const currentSize = product.sizes.find(s => s.size === selectedSize);
  const currentCalories = currentSize.calories.replace(" calories", ""); 
  const currentCapacity = currentSize.capacity;
  const goToCategory = () => {
    navigate('/menu', { state: { selectedCategory: product.subcategory } });
  };

  return (
    <>
      <div className="bg-white border-b border-gray-200  shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <nav className="flex items-center gap-3 text-lg font-medium">
            <Link to="/menu" className="text-green-700 hover:underline">Menu</Link>
            <span className="text-gray-400">/</span>
            <button onClick={goToCategory} className="text-green-700 hover:underline cursor-pointer">
              {product.subcategory}
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>
      <div className="bg-[#1e3932] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="shrink-0">
            <img
              src={product.img}
              alt={product.name}
              className="w-80 h-96 object-contain drop-shadow-2xl"
            />
          </div>

          <div className="text-center md:text-left">
            <h1 className="text-5xl font-bold mb-4">{product.name}</h1>
            <p className="text-2xl opacity-90">
              {currentCalories} calories
              <span className="text-lg block mt-2 opacity-75">{selectedSize} ({currentCapacity})</span>
            </p>
          </div>
        </div>
      </div>
      <div className="w-[80%] m-auto py-7">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-bold mb-6">Size options</h2>
            <div className="h-0.5 bg-green-200 relative">
              <div className="absolute left-0 top-0 w-16 h-0.5 bg-green-600"></div>
            </div>
            <div className="py-12 flex justify-center gap-16">
              {product.sizes.map((size) => {
                const selected = selectedSize === size.size;

                return (
                  <button
                    key={size.size}
                    onClick={() => setSelectedSize(size.size)}
                    className="flex flex-col items-center justify-center gap-3"
                  >
                    <div className="relative">
                      <CiCoffeeCup 
                        className={`transition-all duration-300 ${
                          selected 
                            ? 'text-green-700 scale-125 drop-shadow-lg' 
                            : 'text-gray-400 scale-100'
                        }`}
                        size={
                          size.size === "Short" || size.size === "Kids" ? 52 :
                          size.size === "Tall" ? 60 :
                          size.size === "Grande" ? 70 :
                          size.size === "Venti" ? 80 :
                          size.size === "Trenta" ? 90 : 70
                        }
                      />
                      {selected && (
                        <div className="absolute -inset-3 border-4 border-green-600 rounded-full pointer-events-none"></div>
                      )}
                    </div>
                    <p className={`font-bold ${selected ? 'text-green-700' : 'text-gray-800'}`}>
                      {size.size}
                    </p>
                    <p className="text-sm text-gray-600">{size.capacity}</p>
                  </button>
                );
              })}
            </div>
            <button 
                onClick={() => dispatch(addToBasket({
                  id: product.id,
                  name: product.name,
                  img: product.img,
                  selectedSize,
                  currentCalories,
                  price: 5.50 
                }))}
                className="mt-12 w-full bg-[#006241] text-white py-5 rounded-full text-xl font-bold hover:bg-green-800 transition flex items-center justify-center gap-3"
              >
                Səbətə əlavə et • ${(5.50).toFixed(2)}
            </button>
            <p className="text-sm text-gray-500 text-center flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 0 000 4z" />
              </svg>
              Select a store to view availability
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#1e3932] text-white py-10">
        <div className="w-xl px-6">
          <h3 className="text-3xl font-bold mb-6">{product.name}</h3>
          <p className="text-lg leading-relaxed opacity-90">
            Black tea, infused with cinnamon, clove and other warming spices, is combined with milk and ice for the perfect balance of sweet and spicy.
          </p>
          <p className="text-xl mt-8">
            {currentCalories} calories · {selectedSize} · {currentCapacity}
          </p>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;
import React from 'react';
import { Link } from 'react-router';

const RightMenu = ({ myData, categories, selectedCategory, onSelect, loading }) => {
  const selectedProducts = selectedCategory
    ? myData.filter(item => item.subcategory === selectedCategory)
    : [];

  const getFirstImage = (cat) => {
    const firstItem = myData.find(item => item.subcategory === cat);
    return firstItem?.img || '';
  };

  return (
    <div className="flex-1 pt-20 px-12">
        <div className="mb-8 text-lg text-gray-600">
            <button
            onClick={() => onSelect(null)}
            className="font-medium text-gray-900 hover:underline cursor-pointer"
            >
            Menu
            </button>
            {selectedCategory && (
            <>
                <span className="mx-2">/</span>
                <span className="text-gray-900 font-medium">{selectedCategory}</span>
            </>
            )}
        </div>
      <h1 className="text-4xl font-bold mb-16">
        {selectedCategory || 'Menu'}
      </h1>
      <hr className="mb-16 border-gray-300" />

      {loading ? (
        <p className="text-center text-gray-500 text-xl">Yüklənir...</p>
      ) : !selectedCategory ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 justify-items-center">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => onSelect(cat)}
              className="text-center group"
            >
              <div className="w-44 h-44 rounded-full overflow-hidden border-8 border-green-900 shadow-xl group-hover:scale-105 transition-transform">
                <img
                  src={getFirstImage(cat)}
                  alt={cat}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-6 text-lg font-medium text-gray-800 group-hover:text-green-700">
                {cat}
              </p>
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 justify-items-center">
          {selectedProducts.map(item => (
                <Link 
                    key={item.id} 
                    to={`/menu/${item.id}`} 
                    className="text-center group block">
                    <div className="w-44 h-44 rounded-full overflow-hidden border-8 border-green-900 shadow-xl group-hover:scale-105 transition-transform">
                    <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover"
                    />
                    </div>
                    <p className="mt-6 text-lg font-medium text-gray-800 group-hover:text-green-700">
                    {item.name}
                    </p>
                </Link>
            ))}
        </div>
      )}
    </div>
  );
};

export default RightMenu;
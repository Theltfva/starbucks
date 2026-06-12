import React from 'react';

const LeftMenu = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div className="w-80  0 pt-20 px-10">
      <h2 className="text-3xl font-bold text-gray-900 mb-12">Drinks</h2>
      <ul className="space-y-7 text-lg">
        {categories.map((cat, i) => (
          <li key={i}>
            <button
              onClick={() => onSelect(cat)}
              className={`block w-full text-left transition-colors ${
                selectedCategory === cat
                  ? 'text-gray-900 font-medium'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeftMenu;
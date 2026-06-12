import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slice/menuSlice';
import LeftMenu from '../components/LeftMenu';
import RightMenu from '../components/RightMenu';

const Menu = () => {
  const dispatch = useDispatch();
  const myData = useSelector((state) => state.product.data);
  const loading = useSelector((state) => state.product.loading);

  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const categories = [...new Set(myData.map(item => item.subcategory))];

  return (
    <div className="w-[80%] m-auto flex mb-7">
      <LeftMenu 
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <RightMenu 
        myData={myData}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
        loading={loading}
      />
    </div>
  );
};

export default Menu;
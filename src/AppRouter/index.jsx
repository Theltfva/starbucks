import React from 'react';
import { Route, Routes } from 'react-router';
import Home from '../pages/Home';
import Layout from '../layout/Layout';
import Menu from '../pages/Menu';
import ProductDetail from '../pages/ProductDetail';

const AppRouter = () => {
  return (
    <Layout>
        <Routes>
            <Route index element={<Home/>}/>
            <Route path='/menu' element={<Menu/>}/>
            <Route path='/menu/:id' element={<ProductDetail/>}/>
        </Routes>
    </Layout>
  );
}

export default AppRouter;

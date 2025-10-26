import { useEffect } from 'react';
import fetchProducts from './productsAPI'; // تأكد من المسار الصحيح

const ProductsComponent = () => {
  useEffect(() => {
    fetchProducts();
  }, []);

  return <div>عرض المنتجات هنا</div>;
};

export default ProductsComponent;

import { useEffect, useState, useMemo } from 'react';
import getProducts from '../services/product.service';

const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const products = await getProducts();
        setProducts(products);
      } catch (error) {
        console.error('Erro ao obter os produtos:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const preferences = useMemo(() => {
    const allPreferences = [];
    products.forEach((product) => {
      const productPreferences = product.preferences.slice(0, 2);
      allPreferences.push(...productPreferences);
    });
    return [...new Set(allPreferences)];
  }, [products]);

  const features = useMemo(() => {
    const allFeatures = [];
    products.forEach((product) => {
      const productFeatures = product.features.slice(0, 2);
      allFeatures.push(...productFeatures);
    });
    return [...new Set(allFeatures)];
  }, [products]);

  return { preferences, features, products, loading, error };
};

export default useProducts;

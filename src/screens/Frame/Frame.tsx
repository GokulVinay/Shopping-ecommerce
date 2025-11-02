import React, { useState, useEffect } from "react";
import { Header } from "../../components/Header";
import { Filters, FilterState } from "../../components/Filters";
import { ProductGrid } from "../../components/ProductGrid";
import { Footer } from "../../components/Footer";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export const Frame = (): JSX.Element => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleFilterChange = (filters: FilterState) => {
    let filtered = [...products];

    if (filters.categories.length > 0) {
      filtered = filtered.filter((product) =>
        filters.categories.some((cat) =>
          product.category.toLowerCase().includes(cat.toLowerCase())
        )
      );
    }

    setFilteredProducts(filtered);
  };

  return (
    <div className="app">
      <Header />

      <section className="hero-section">
        <div className="container">
          <h1>DISCOVER OUR PRODUCTS</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
            scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
          </p>
        </div>
      </section>

      <main className="main-content">
        <div className="container">
          <div className="content-wrapper">
            <button
              className="mobile-filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>

            <div className={`filters-wrapper ${showFilters ? "show" : ""}`}>
              <Filters onFilterChange={handleFilterChange} />
            </div>

            <div className="products-wrapper">
              <ProductGrid products={filteredProducts} loading={loading} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

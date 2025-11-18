import axios from "axios";
import { useEffect, useState, useMemo } from "react";
import Pagination from "./Pagination";
import { useNavigate } from "react-router-dom";

function ProductListing({ addToCart, toggleWishlist, wishlist }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minRating, setMinRating] = useState(0);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true); // Add loading state
  const [error, setError] = useState(null); // Add error state

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError("Failed to load products. Please try again later.");
        setLoading(false);
        // Optional: Still log to console for debugging
        console.error("Error fetching products:", error);
      });
  }, []);

  // Get unique categories
  const categories = useMemo(() => {
    const allCategories = products.map((product) => product.category);
    return ["all", ...new Set(allCategories)];
  }, [products]);

  // Filters and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;

      const matchesRating = product.rating.rate >= minRating;

      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

      return matchesSearch && matchesCategory && matchesRating && matchesPrice;
    });

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      case "name":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        // Default sort (keep original order)
        break;
    }

    return filtered;
  }, [products, searchQuery, selectedCategory, minRating, priceRange, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedProducts, currentPage, itemsPerPage]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, minRating, priceRange, sortBy, itemsPerPage]);

  const openModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  const handleEditDetails = () => {
    if (selectedProduct) {
      closeModal(); // Close the modal first
      navigate(`/products/${selectedProduct.id}`); // Navigate to product details
    }
  };

  const truncateText = (text, maxLength) => {
    if (!text) return "";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength);
  };

  const shouldTruncate = (text, maxLength) => {
    return text && text.length > maxLength;
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const clearFilters = () => {
    setSelectedCategory("all");
    setMinRating(0);
    setPriceRange([0, Math.max(...products.map((p) => p.price))]);
    setSearchQuery("");
    setSortBy("default");
  };

  if (loading) return <div className="container text-center py-5">Loading products...</div>;
  if (error) return <div className="container alert alert-danger mt-4">{error}</div>;

  return (
    <div className="container">
      <h1 className="my-4">Our Products</h1>

      {/* Mobile-First Search & Filters */}
      <div className="mb-4">
        {/* Always Visible Search Bar with Filter Button */}
        <div className="card mb-3">
          <div className="card-body py-3">
            <div className="row align-items-center">
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text bg-light border-0">
                    <i className="bi bi-search text-muted"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control border-0 bg-light"
                    placeholder="What are you looking for?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ borderRadius: "0.375rem" }}
                  />
                </div>
              </div>
              <div className="col-auto">
                <button
                  className="btn btn-outline-primary d-lg-none"
                  onClick={() => setShowFilters(!showFilters)}>
                  <i className={`bi bi-${showFilters ? "x" : "filter"}`}></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Filter Chips - Always Visible */}
        <div className="d-flex flex-wrap gap-2 mb-3">
          {selectedCategory !== "all" && (
            <span className="badge bg-primary">
              {selectedCategory}
              <button
                className="btn-close btn-close-white ms-1"
                style={{ fontSize: "0.7rem" }}
                onClick={() => setSelectedCategory("all")}></button>
            </span>
          )}
          {minRating > 0 && (
            <span className="badge bg-warning text-dark">
              {minRating}+ Stars
              <button
                className="btn-close ms-1"
                style={{ fontSize: "0.7rem" }}
                onClick={() => setMinRating(0)}></button>
            </span>
          )}
          {priceRange[1] < (Math.ceil(Math.max(...products.map((p) => p.price))) || 1000) && (
            <span className="badge bg-info text-dark">
              Under ${priceRange[1]}
              <button
                className="btn-close ms-1"
                style={{ fontSize: "0.7rem" }}
                onClick={() =>
                  setPriceRange([0, Math.ceil(Math.max(...products.map((p) => p.price))) || 1000])
                }></button>
            </span>
          )}
          {searchQuery && (
            <span className="badge bg-secondary">
              "{searchQuery}"
              <button
                className="btn-close btn-close-white ms-1"
                style={{ fontSize: "0.7rem" }}
                onClick={() => setSearchQuery("")}></button>
            </span>
          )}
        </div>

        {/* Collapsible Advanced Filters */}
        <div className={`card ${showFilters ? "d-block" : "d-none d-lg-block"}`}>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6 col-lg-3">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === "all"
                        ? "All Categories"
                        : category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6 col-lg-2">
                <label className="form-label">Min Rating</label>
                <select
                  className="form-select"
                  value={minRating}
                  onChange={(e) => setMinRating(parseFloat(e.target.value))}>
                  <option value={0}>All Ratings</option>
                  <option value={4}>4+ ⭐</option>
                  <option value={3}>3+ ⭐</option>
                  <option value={2}>2+ ⭐</option>
                  <option value={1}>1+ ⭐</option>
                </select>
              </div>

              <div className="col-md-6 col-lg-3">
                <label className="form-label">Max Price: ${priceRange[1]}</label>
                <input
                  type="range"
                  className="form-range"
                  min="0"
                  max={Math.ceil(Math.max(...products.map((p) => p.price))) || 1000}
                  step="5"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                />
              </div>

              <div className="col-md-6 col-lg-2">
                <label className="form-label">Sort By</label>
                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}>
                  <option value="default">Featured</option>
                  <option value="price-low">Price: Low</option>
                  <option value="price-high">Price: High</option>
                  <option value="rating">Top Rated</option>
                  <option value="name">A-Z</option>
                </select>
              </div>

              <div className="col-md-6 col-lg-2">
                <label className="form-label">Per Page</label>
                <select
                  className="form-select"
                  value={itemsPerPage}
                  onChange={(e) => setItemsPerPage(parseInt(e.target.value))}>
                  <option value={8}>8</option>
                  <option value={12}>12</option>
                  <option value={16}>16</option>
                  <option value={20}>20</option>
                </select>
              </div>

              <div className="col-12">
                <div className="d-flex justify-content-between align-items-center">
                  <small className="text-muted">
                    {filteredAndSortedProducts.length} products found
                  </small>
                  <div>
                    <button
                      className="btn btn-outline-secondary btn-sm me-2"
                      onClick={clearFilters}>
                      Clear All
                    </button>
                    <button
                      className="btn btn-primary btn-sm d-lg-none"
                      onClick={() => setShowFilters(false)}>
                      Apply Filters
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Pagination */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-2">
          <label className="form-label mb-0">Items per page:</label>
          <select
            className="form-select form-select-sm w-auto"
            value={itemsPerPage}
            onChange={(e) => setItemsPerPage(parseInt(e.target.value))}>
            <option value={8}>8</option>
            <option value={12}>12</option>
            <option value={16}>16</option>
            <option value={20}>20</option>
          </select>
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            size="sm"
          />
        )}
      </div>

      {/* Products Grid */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        {paginatedProducts.map((product) => (
          <div className="col" key={product.id}>
            <div
              className="card h-100"
              style={{ cursor: "pointer" }}
              onClick={() => openModal(product)}>
              {/* Wishlist Heart */}
              <div className="position-absolute top-0 end-0 m-2">
                <button
                  className="btn btn-light btn-sm p-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product);
                  }}
                  style={{ borderRadius: "50%", width: "32px", height: "32px" }}>
                  <i
                    className={`bi ${
                      isInWishlist(product.id) ? "bi-heart-fill text-danger" : "bi-heart"
                    }`}
                    style={{ fontSize: "1.2rem" }}></i>
                </button>
              </div>

              {/* Product Rating */}
              <div className="position-absolute top-0 start-0 m-2">
                <span className="badge bg-warning text-dark">
                  <i className="bi bi-star-fill me-1"></i>
                  {product.rating.rate}
                </span>
              </div>

              <img
                src={product.image}
                className="card-img-top"
                alt={product.title}
                style={{ height: "200px", objectFit: "contain", padding: "1rem" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title" style={{ fontSize: "1rem" }}>
                  {product.title}
                </h5>
                <div className="card-text flex-grow-1" style={{ fontSize: "0.9rem" }}>
                  {truncateText(product.description, 100)}
                  {shouldTruncate(product.description, 100) && (
                    <>
                      ...{" "}
                      <button
                        className="btn btn-link p-0 text-decoration-none"
                        style={{ fontSize: "0.9rem" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          openModal(product);
                        }}>
                        Read More
                      </button>
                    </>
                  )}
                </div>
                <div className="mt-auto">
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="fw-bold h5 mb-0">${product.price.toFixed(2)}</p>
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results Message */}
      {paginatedProducts.length === 0 && (
        <div className="text-center py-5">
          <i className="bi bi-search" style={{ fontSize: "3rem", color: "#6c757d" }}></i>
          <p className="lead mt-3">No products found matching your criteria</p>
          <button className="btn btn-primary" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      )}

      {/* Bottom Pagination */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {/* Product Modal */}
      {showModal && selectedProduct && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={closeModal}>
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selectedProduct.title}</h5>
                <button type="button" className="btn-close" onClick={closeModal}></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <img
                      src={selectedProduct.image}
                      className="img-fluid rounded"
                      alt={selectedProduct.title}
                      style={{ maxHeight: "400px", objectFit: "contain" }}
                    />
                  </div>
                  <div className="col-md-6">
                    <h4 className="text-primary">${selectedProduct.price.toFixed(2)}</h4>
                    <p className="text-muted">
                      <strong>Category:</strong>{" "}
                      {selectedProduct.category.charAt(0).toUpperCase() +
                        selectedProduct.category.slice(1)}
                    </p>
                    <p className="text-muted">
                      <strong>Rating:</strong> {selectedProduct.rating.rate} ⭐ (
                      {selectedProduct.rating.count} reviews)
                    </p>
                    <div className="mt-3">
                      <h6>Description:</h6>
                      <p className="mt-2">{selectedProduct.description}</p>
                    </div>
                    <div className="mt-4">
                      <div className="d-flex flex-column gap-2">
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-primary flex-grow-1"
                            onClick={() => {
                              addToCart(selectedProduct);
                              closeModal();
                            }}>
                            Add to Cart
                          </button>
                          <button
                            className={`btn ${
                              isInWishlist(selectedProduct.id)
                                ? "btn-danger"
                                : "btn-outline-secondary"
                            }`}
                            onClick={() => toggleWishlist(selectedProduct)}>
                            <i
                              className={`bi ${
                                isInWishlist(selectedProduct.id) ? "bi-heart-fill" : "bi-heart"
                              }`}></i>{" "}
                            Wishlist
                          </button>
                        </div>
                        {/* Add Edit Details Button */}
                        <button
                          className="btn btn-outline-warning w-100"
                          onClick={handleEditDetails}>
                          <i className="bi bi-pencil-square me-2"></i>
                          Edit Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductListing;

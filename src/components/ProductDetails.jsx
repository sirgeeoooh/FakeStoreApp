import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        setProduct(response.data);
        setLoading(false);
      })
      .catch(() => {
        // Remove 'error' parameter
        setError("Failed to load product details. Please try again later.");
        setLoading(false);
      });
  }, [id]);

  const handleDelete = () => {
    setDeleteError(null);
    axios
      .delete(`https://fakestoreapi.com/products/${id}`)
      .then(() => {
        setShowDeleteModal(false); // ✅ Close modal first
        setDeleteSuccess(true); // ✅ Then show success message
        setTimeout(() => {
          navigate("/products");
        }, 2000);
      })
      .catch(() => {
        setDeleteError("Failed to delete product. Please try again.");
      });
  };

  if (loading) return <div className="container text-center py-5">Loading product details...</div>;
  if (error) return <div className="container alert alert-danger mt-4">{error}</div>;
  if (!product) return <div className="container alert alert-warning mt-4">Product not found</div>;

  return (
    <div className="container">
      {deleteSuccess && (
        <div className="alert alert-success mt-4">
          Product deleted successfully! Redirecting to products page...
          <div className="mt-2">
            <small>
              <strong>Note:</strong> This is a mock API. The product won't be permanently deleted
              from the database.
            </small>
          </div>
        </div>
      )}
      <div className="row">
        <div className="col-md-6">
          <img
            src={product.image}
            className="img-fluid rounded"
            alt={product.title}
            style={{ maxHeight: "500px", objectFit: "contain" }}
          />
        </div>
        <div className="col-md-6">
          <h1>{product.title}</h1>
          <h3 className="text-primary">${product.price.toFixed(2)}</h3>
          <p className="text-muted">
            <strong>Category:</strong>{" "}
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </p>
          <p className="text-muted">
            <strong>Rating:</strong> {product.rating?.rate} ⭐ ({product.rating?.count} reviews)
          </p>
          <div className="mt-4">
            <h5>Description:</h5>
            <p>{product.description}</p>
          </div>
          <div className="mt-4">
            <div className="d-flex gap-2 flex-wrap">
              <button className="btn btn-primary" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
              <button className="btn btn-warning" onClick={() => navigate(`/edit-product/${id}`)}>
                Edit Product
              </button>
              <button className="btn btn-danger" onClick={() => setShowDeleteModal(true)}>
                Delete Product
              </button>
              <button className="btn btn-outline-secondary" onClick={() => navigate("/products")}>
                Back to Products
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}></button>
              </div>
              <div className="modal-body">
                {deleteError && <div className="alert alert-danger mb-3">{deleteError}</div>}
                <p>
                  Are you sure you want to delete "{product.title}"? This action cannot be undone.
                </p>
                <div className="mt-3 alert alert-info">
                  <small>
                    <strong>Note:</strong> This is a mock API. The product won't be permanently
                    deleted from the database.
                  </small>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}>
                  Cancel
                </button>
                <button type="button" className="btn btn-danger" onClick={handleDelete}>
                  Delete Product
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetails;

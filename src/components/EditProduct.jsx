import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false); // Add delete modal state
  const [deleteError, setDeleteError] = useState(null);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        setFormData({
          title: response.data.title,
          price: response.data.price.toString(),
          description: response.data.description,
          category: response.data.category,
          image: response.data.image,
        });
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load product. Please try again later.");
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUpdating(true);
    setError(null);

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
    };

    axios
      .put(`https://fakestoreapi.com/products/${id}`, productData)
      .then(() => {
        setUpdating(false);
        setSuccess(true);
        setTimeout(() => {
          navigate("/products");
        }, 2000);
      })
      .catch(() => {
        setError("Failed to update product. Please check your connection and try again.");
        setUpdating(false);
      });
  };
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

  if (loading) return <div className="container text-center py-5">Loading product data...</div>;
  if (error) return <div className="container alert alert-danger mt-4">{error}</div>;

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h1 className="my-4">Edit Product</h1>

          {/* Success messages */}
          {success && (
            <div className="alert alert-success">
              Product updated successfully! Redirecting to products page...
            </div>
          )}

          {deleteSuccess && (
            <div className="alert alert-success">
              Product deleted successfully! Redirecting to products page...
              <div className="mt-2">
                <small>
                  <strong>Note:</strong> This is a mock API. The product won't be permanently
                  deleted from the database.
                </small>
              </div>
            </div>
          )}

          {error && <div className="alert alert-danger">{error}</div>}

          <div className="card">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {/* ... form fields (same as before) ... */}
                <div className="mb-3">
                  <label className="form-label">Product Title *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    disabled={updating || success || deleteSuccess}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Price *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-control"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    disabled={updating || success || deleteSuccess}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description *</label>
                  <textarea
                    className="form-control"
                    name="description"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    disabled={updating || success || deleteSuccess}></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label">Category *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    disabled={updating || success || deleteSuccess}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Image URL *</label>
                  <input
                    type="url"
                    className="form-control"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    required
                    disabled={updating || success || deleteSuccess}
                  />
                </div>

                <div className="d-flex gap-2 flex-wrap">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={updating || success || deleteSuccess}>
                    {updating ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Updating...
                      </>
                    ) : (
                      "Update Product"
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/products")}
                    disabled={updating || deleteSuccess}>
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger ms-auto"
                    onClick={() => setShowDeleteModal(true)}
                    disabled={updating || success || deleteSuccess}>
                    Delete Product
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-3 alert alert-info">
            <small>
              <strong>Note:</strong> This is a mock API. The product won't be permanently updated or
              deleted in the database.
            </small>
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
                  Are you sure you want to delete "{formData.title}"? This action cannot be undone.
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

export default EditProduct;

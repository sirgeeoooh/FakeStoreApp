import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddProduct() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear errors when user starts typing
    if (error) setError(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
    };

    axios
      .post("https://fakestoreapi.com/products", productData)
      .then(() => {
        // Remove 'response' parameter since it's unused
        setLoading(false);
        setSuccess(true);
        setTimeout(() => {
          navigate("/products");
        }, 2000);
      })
      .catch(() => {
        // Remove 'error' parameter since it's unused
        setError("Failed to create product. Please check your connection and try again.");
        setLoading(false);
      });
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h1 className="my-4">Add New Product</h1>

          {success && (
            <div className="alert alert-success">
              Product created successfully! Redirecting to products page...
            </div>
          )}

          {error && <div className="alert alert-danger">{error}</div>}

          <div className="card">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Product Title *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    disabled={loading || success}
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
                    disabled={loading || success}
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
                    disabled={loading || success}></textarea>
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
                    disabled={loading || success}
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
                    disabled={loading || success}
                  />
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary" disabled={loading || success}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Creating...
                      </>
                    ) : (
                      "Create Product"
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/products")}
                    disabled={loading}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-3 alert alert-info">
            <small>
              <strong>Note:</strong> This is a mock API. The product won't be permanently created in
              the database.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;

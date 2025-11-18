import { useState } from "react";

function WishlistPage({ wishlist, toggleWishlist, addToCart }) {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState(null);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailSubmit = () => {
    if (!validateEmail(email)) {
      setEmailStatus("error");
      return;
    }

    // Simulate email sending
    setEmailStatus("sending");
    setTimeout(() => {
      setEmailStatus("success");
      setTimeout(() => {
        setShowEmailModal(false);
        setEmail("");
        setEmailStatus(null);
      }, 2000);
    }, 1500);
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center my-4">
        <h1>My Wishlist</h1>
        {wishlist.length > 0 && (
          <button className="btn btn-primary" onClick={() => setShowEmailModal(true)}>
            <i className="bi bi-envelope me-2"></i>Email Wishlist
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-heart" style={{ fontSize: "3rem", color: "#6c757d" }}></i>
          <p className="lead mt-3">Your wishlist is empty</p>
          <a href="/products" className="btn btn-primary">
            Explore Products
          </a>
        </div>
      ) : (
        <div className="row">
          {wishlist.map((product) => (
            <div className="col-md-6 col-lg-4 mb-4" key={product.id}>
              <div className="card h-100">
                <div className="position-absolute top-0 end-0 m-2">
                  <button
                    className="btn btn-danger btn-sm p-1"
                    onClick={() => toggleWishlist(product)}
                    style={{ borderRadius: "50%", width: "32px", height: "32px" }}>
                    <i className="bi bi-heart-fill"></i>
                  </button>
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
                  <p className="fw-bold h5 text-primary">${product.price.toFixed(2)}</p>
                  <div className="mt-auto">
                    <button
                      className="btn btn-outline-primary w-100"
                      onClick={() => addToCart(product)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Email Modal */}
      {showEmailModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Email Wishlist</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowEmailModal(false)}></button>
              </div>
              <div className="modal-body">
                {emailStatus === "success" ? (
                  <div className="alert alert-success text-center">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Wishlist sent successfully!
                  </div>
                ) : (
                  <>
                    <div className="mb-3">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        className={`form-control ${emailStatus === "error" ? "is-invalid" : ""}`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                      />
                      {emailStatus === "error" && (
                        <div className="invalid-feedback">Please enter a valid email address</div>
                      )}
                    </div>
                    <p className="text-muted">
                      We'll send your {wishlist.length} item{wishlist.length !== 1 ? "s" : ""} to
                      this email.
                    </p>
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowEmailModal(false)}
                  disabled={emailStatus === "sending"}>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleEmailSubmit}
                  disabled={emailStatus === "sending" || emailStatus === "success"}>
                  {emailStatus === "sending" ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Sending...
                    </>
                  ) : (
                    "Send Wishlist"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WishlistPage;

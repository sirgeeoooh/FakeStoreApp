function CartPage({ cartItems }) {
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="container">
      <h1 className="my-4">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-cart-x" style={{ fontSize: "3rem", color: "#6c757d" }}></i>
          <p className="lead mt-3">Your cart is empty</p>
          <a href="/products" className="btn btn-primary">
            Continue Shopping
          </a>
        </div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="card mb-3">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-2">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="img-fluid"
                      style={{ maxHeight: "80px", objectFit: "contain" }}
                    />
                  </div>
                  <div className="col-md-6">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="text-muted mb-0">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="col-md-2">
                    <p className="mb-0">Quantity: {item.quantity}</p>
                  </div>
                  <div className="col-md-2">
                    <p className="fw-bold mb-0">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="card">
            <div className="card-body">
              <div className="row">
                <div className="col-md-8"></div>
                <div className="col-md-4">
                  <h4 className="text-end">Total: ${totalPrice.toFixed(2)}</h4>
                  <button className="btn btn-primary w-100 mt-3">Checkout</button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;

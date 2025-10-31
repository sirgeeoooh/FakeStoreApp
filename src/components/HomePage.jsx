import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    // Replace '/products' with your actual route
    navigate("/products");
  };

  return (
    <div className="home-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="welcome-content text-center">
              <h1 className="display-4 fw-bold mb-4">Welcome to Seaside Store</h1>
              <p className="lead mb-4">Discover the finest coastal products and beach essentials</p>
              <button className="btn btn-primary btn-lg" onClick={handleExploreClick}>
                Explore Our Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default HomePage;

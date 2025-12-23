import { FaHeart } from "react-icons/fa";
import "./ProductDetail.css";
import "bootstrap/dist/css/bootstrap.min.css";


const ProductDetail = () => {
  return (
    <div className="container py-5">

      {/* Breadcrumb */}
      <p className="text-muted">
        Home / Shop / <span className="fw-semibold">Sweet autumn leaves</span>
      </p>

      <h1 className="product-title mb-5">Product detail</h1>

      <div className="row">
        {/* Left Images */}
        <div className="col-md-6">
          <img
            src="https://themewagon.github.io/cake/img/shop/details/product-big-1.jpg"
            className="img-fluid main-img"
            alt="product"
          />

          <div className="d-flex mt-3 gap-2">
            <img className="thumb-img" src="https://themewagon.github.io/cake/img/shop/details/product-big-2.jpg" />
            <img className="thumb-img" src="https://themewagon.github.io/cake/img/shop/details/product-big-4.jpg" />
            <img className="thumb-img" src="https://themewagon.github.io/cake/img/shop/details/product-big-3.jpg" />
          </div>
        </div>

        {/* Right Content */}
        <div className="col-md-6">
          <span className="badge bg-dark mb-2">Cupcake</span>

          <h3 className="fw-bold">SWEET AUTUMN LEAVES</h3>
          <h5 className="price">$26.41</h5>

          <p className="text-muted">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, eiusmod tempor incididunt.
          </p>

          <p><strong>SKU:</strong> 17</p>
          <p><strong>Category:</strong> Biscuit cake</p>
          <p><strong>Tags:</strong> Gadgets, minimalistic</p>

          {/* Quantity */}
          <div className="d-flex align-items-center gap-3 my-4">
            <div className="qty-box">
              <button>-</button>
              <span>2</span>
              <button>+</button>
            </div>

            <button className="btn btn-warning text-white px-4">
              ADD TO CART
            </button>

            <button className="wishlist">
              <FaHeart />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <hr className="my-5" />

      <ul className="nav nav-tabs mb-3">
        <li className="nav-item"><span className="nav-link active">Description</span></li>
        <li className="nav-item"><span className="nav-link">Additional information</span></li>
        <li className="nav-item"><span className="nav-link">Reviews (1)</span></li>
      </ul>

      <p className="text-muted">
        This delectable Strawberry Pie is an extraordinary treat filled with sweet and tasty chunks of delicious strawberries.
      </p>

      {/* Related Products */}
      <h2 className="text-center mt-5 mb-4">Related Products</h2>

      <div className="row">
        {["Dozen Cupcakes", "Cookies & Cream", "Gluten Free"].map((item, i) => (
          <div className="col-md-4 text-center" key={i}>
            <img
              src="https://images.unsplash.com/photo-1601972599720-b4e2d9d8e8ae"
              className="img-fluid related-img"
            />
            <p className="badge bg-light text-dark mt-2">Cupcake</p>
            <h6>{item}</h6>
            <p className="fw-semibold">$30.00</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ProductDetail;

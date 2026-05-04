import { Link } from "react-router-dom";
import Product from "../Data/Product"; 
import "../style/style.css";

const Products = ({ addToCart }) => {
  return (
    <div className="products">
      <h1>Our Collection</h1>

      <div className="product-grid">
        {Product.map((product) => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>R{product.price}</p>
            <p>{product.shortDesc}</p>

            
            <Link to={`/product/${product.id}`}>
              <button>View Details</button>
            </Link>

            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
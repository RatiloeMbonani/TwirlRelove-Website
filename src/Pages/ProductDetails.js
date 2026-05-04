import { useParams } from "react-router-dom";
import products from "../Data/Product";

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  return (
    <div className="details">
      <img src={product.image} alt={product.name} />
     
      <div className="details-info">
      <h2>Name: {product.name} </h2>
      <p>Price:R {product.price}</p>
      <p>Size: {product.size} </p>
      
      <button onClick={() => addToCart(product)}>
          ADD TO CART
        <i className="fa-solid fa-cart-shopping"></i>
      </button>
      </div>
    </div>
  );
};

export default ProductDetails;
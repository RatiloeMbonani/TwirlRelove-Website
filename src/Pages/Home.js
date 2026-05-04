import { Link } from "react-router-dom";
import Product from "../Data/Product"; 
import "../style/style.css";

const highlightedProducts = Product.slice(0, 3);
const Home= () =>{
    return(
        <main>
            <section className="welcome-section">
        <h1>Welcome to Twirls & Relove!</h1>
        <p> Step into a world where elegance meets sustainability. We’re thrilled to 
            help every young woman feel confident and have an unforgettable time on her special night.</p>
  
        <h2>About Us</h2>
        <p>
          At <strong>Twirls & Relove</strong>, we specialize in giving pre-loved gowns a
          second chance to shine. Our curated collection of stunning, designer-quality dresses
          ensures that luxury fashion is accessible and affordable. Every gown has a story,
          and we’re here to help make your matric dance night one to remember.
        </p>
    
         </section>
    
      <section className="mission-vision">
        <div className="mission">
          <h2>Our Mission</h2> 
          <p>
            To empower young women to look and feel their best, while promoting
            sustainable fashion by giving beautiful gowns a new life.
          </p>
        </div>
        <div className="vision">
          <h2>Our Vision</h2>
          <p>
            To become the leading destination for memorable, eco-friendly gown rentals,
            creating unforgettable experiences without compromising style or the environment.
          </p>
        </div>
      </section>

      
     <section className="highlights-section">
  <h2 className="section-title">Featured Dresses</h2>

  <div className="product-grid">
    {highlightedProducts.map((product) => (
      <div key={product.id} className="card">
        <img src={product.image} alt={product.name} />
        <h3>{product.name}</h3>
        <p>R{product.price}</p>
        <p>{product.shortDesc}</p>

        <Link to={`/product/${product.id}`}>
          <button>View Details </button>
        </Link>
      </div>
    ))}
  </div>
</section>

</main>
)}
export default Home;
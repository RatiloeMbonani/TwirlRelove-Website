import React  from "react";
import "../style/style.css";
import blog1 from "../Gallery/dress22.jpg";
import blog2 from "../Gallery/dress18.jpg";



const Blog = () => {
      return (
       <div className= "blog-section">
       <h2>Our Blog</h2>

        <div className="blog-container">
        <div className="blog-card">
         <img src={blog1} alt="blog1" />

      <h3>How to choose the perfect matric dance dress</h3>
      <p>
        Choosing the perfect matric dance dress can feel overwhelming, but it
        doesn’t have to be. Consider your body shape, preferred colors, and
        comfort. At Twirls & Relove, we help you find a dress that makes you feel
        confident and beautiful without overspending.
       </p>
       </div>

    <div className="blog-card">
    <img src={blog2} alt="blog2" />
      <h3>Why Buying a Pre-Owned Dress is a Smart Choice</h3>
       <p>
            Buying a pre-owned dress is both affordable and sustainable. Instead of 
            spending a large amount on a dress you may only wear once, choosing a pre-loved 
            gown allows you to enjoy high-quality fashion at a lower price. This makes it a smart, 
            stylish, and environmentally friendly choice for any special occasion.
     </p>
    </div>

  </div>
   </div>
  
  )
};

export default Blog;
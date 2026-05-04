import React from "react";
import "../style/style.css";
import team from "../Data/TeamMembers";

const leftTeam = team.slice(0, 2);
const rightTeam = team.slice(2, 4);


const About= () =>{
    return(
        <main>
           <section className="About">
            <h1>About Twirls & Relove</h1>
           </section>

           <section className="history">
            <h2>Our Story</h2>
            <p><italics>Twirls & Relove</italics> was born from a simple idea, my friends and I didn’t know what to do
             with our matric dance gowns after the event. We realised that instead of letting them go to waste, we could 
             make them accessible to other learners at an affordable price. What started as a small initiative to help 
             others quickly grew into a meaningful mission. Along the way, we also discovered that many influencers and 
             celebrities faced the same challenge of unused dresses, and some chose to donate them to us. This allowed us
              to expand our collection and continue helping more learners look their best without the high cost.
            </p>
            <p>Today, we proudly offer a carefully curated collection of elegant, high-quality dresses, allowing every young
             woman to feel confident, stylish, and unforgettable on her special night.</p>
           </section>


           <section className="values">
            <h2>Our Values</h2>
             <ul>
            <li><strong>Confidence:</strong> We believe every young woman deserves to feel beautiful and self-assured.</li>
            <li><strong>Sustainability:</strong> We promote eco-friendly fashion by reusing and extending the life of gowns.</li>
            <li><strong>Accessibility:</strong> Luxury fashion should be affordable and available to everyone.</li>
           <li><strong>Quality:</strong> Every gown is carefully selected and professionally cleaned to meet high standards.</li>
            </ul>
           </section>

           <section className="goals-objective">
            <h2>Our Goals & Objcetive</h2>
            <ul>
          <li>To expand our gown collection with more unique and designer pieces.</li>
          <li>To make sustainable fashion a popular and preferred choice among young women.</li>
          <li>To provide an exceptional and personalized customer experience.</li>
          <li>To grow our brand into a trusted name in gown resell across the country.</li>
        </ul>
           </section>


           <section className="team-section">
            
            <h2>Meet The Team</h2>
            <p> Our team is made up of passionate individuals who love fashion, creativity, and helping others feel
                their best. From stylists to customer support, every member of Twirls & Relove is dedicated to making
                 your experience smooth, enjoyable, and memorable.</p>
           
          
         <div className="team-container">
            <div className="team-column">
                 {leftTeam.map((member) => (
                <div className="team-member" key={member.id}>
             <img src={member.image} alt={member.name} />
              <div>
             <h3>{member.name}</h3>
              <p>{member.role}</p>
             </div>
             </div>
             ))}
           </div>

          <div className="team-column">
           {rightTeam.map((member) => (
           <div className="team-member" key={member.id}>
          <img src={member.image} alt={member.name} />
          <div>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
          </div>
           ))}
         </div>

         </div>       

           </section>
        </main>
    )
}


export default About;
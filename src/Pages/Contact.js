import { useState, useEffect } from "react";
import React from "react";
import "../style/style.css";

const Contact = () => {

  const initialValues = { name: "", email: "", message: "" };
  const [formValues, setFormValues] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate(formValues);
    setFormErrors(errors);
    setIsSubmit(true);
  };

 
  useEffect(() => {
    if (Object.keys(formErrors).length === 0 && isSubmit) {
      console.log("Form submitted:", formValues);
    }
  }, [formErrors, isSubmit, formValues]);
  
  const validate = (values) => {
    const errors = {};
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!values.name) {
      errors.name = "Name is required!";
    }
    if (!values.email) {
      errors.email = "Email is required!";
    } else if (!regex.test(values.email)) {
      errors.email = "Invalid email format!";
    }
    if (!values.message) {
      errors.message = "Message is required!";
    }
    return errors;
  };

    
  return (
    <main>
      <form onSubmit={handleSubmit}>
        <h2>Book Your Appointment</h2>

        <div className="input-box">
          <label>Full Name</label>
          <input type="text"
            className="field"
            placeholder="Enter your name"
            name="name"
            value={formValues.name}
            onChange={handleChange}
          />
          <p className="error">{formErrors.name}</p>
        </div>

        <div className="input-box">
          <label>Email</label>
          <input type="email"
            className="field"
            placeholder="Enter your email"
            name="email"
            value={formValues.email}
            onChange={handleChange}
          />
          <p className="error">{formErrors.email}</p>
        </div>

      
        <div className="input-box">
          <label>Your Message</label>
          <textarea
            className="field mess" 
            placeholder="Enter your message"
             name="message" value={formValues.message} onChange={handleChange}
          ></textarea>
          <p className="error">{formErrors.message}</p>
        </div>

      
        <button type="submit">Submit</button>
        {Object.keys(formErrors).length === 0 && isSubmit && (
          <p className="success">✅ Form submitted successfully!</p>
        )}
      </form>

      

    <section className = "Contact-Socials" >
      <div className="contact-us">
           <p className="contact-info">
            <i className="fa-solid fa-location-dot"></i>: 83 Rivonia Road <br />
              Sandton <br />
              2196 <br />
              South Africa <br />
            <i className="fa-solid fa-phone"></i>: +27 79 565 7897 <br />
            <i className="fa-solid fa-envelope"></i>: info@twirlandrelove.com
          </p>
       </div>

     <div className="social-media">
     < p className="social-media">
        <p><i className="fa-brands fa-instagram"></i> @twirlRelove</p>
        <p><i className="fa-brands fa-tiktok"></i> @Twirl & Relove</p>
        <p><i className="fa-brands fa-twitter"></i> TwirlRelove</p>
        <p><i className="fa-brands fa-facebook"></i> Twirl & Relove</p>
        </p>
        
      </div>
    
      </section>
    </main>
  );
};

export default Contact;
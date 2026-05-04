import React from "react";
import "../style/style.css";

function Cart({ cart, setCart }) {
  const increase = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCart(updatedCart);
  };

  
  const decrease = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

   const total = cart.reduce(
  (sum, item) => sum + Number(item.price) * item.quantity,0);

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className = "cart-buttons">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.price}</p>

              <div className="quantity">
                <button onClick={() => decrease(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increase(item.id)}>+</button>
              </div>
            </div>
          ))}

          <h3>Total: R{total.toFixed(2)}</h3>
        </div>
      )}
    </div>
  );
}

export default Cart;
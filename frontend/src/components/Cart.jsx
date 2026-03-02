import { useCart } from "../context/CartContext";
import { useState } from "react";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    
    setIsCheckingOut(true);
    
    try {
      // Create order data
      const orderData = {
        customer_name: 'Guest User', // In real app, this would be a form
        customer_email: 'guest@example.com', // In real app, this would be from form
        customer_phone: '000-000-0000', // In real app, this would be from form
        shipping_address: '123 Main St, City, State 12345', // In real app, this would be from form
        total_price: getCartTotal(),
        order_items: cart.map(item => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.price
        }))
      };

      // Send order to backend
      const response = await fetch('http://127.0.0.1:8001/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();

      if (response.ok) {
        clearCart();
        setIsOpen(false);
        alert(`Order #${result.order_id} placed successfully! Total: $${getCartTotal().toFixed(2)}`);
      } else {
        alert(`Failed to place order: ${result.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-dropdown">
        <button className="cart-button" onClick={() => setIsOpen(!isOpen)}>
          🛒 Cart (0)
        </button>
        {isOpen && (
          <div className="cart-content">
            <div className="cart-empty">
              <p>Your cart is empty</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="cart-dropdown">
      <button className="cart-button" onClick={() => setIsOpen(!isOpen)}>
        🛒 Cart ({cart.reduce((count, item) => count + item.quantity, 0)})
      </button>
      {isOpen && (
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p className="cart-item-price">${item.price}</p>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-footer">
            <div className="cart-total">
              <strong>Total: ${getCartTotal().toFixed(2)}</strong>
            </div>
            <button 
              className="checkout-btn" 
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? 'Processing...' : 'Checkout'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

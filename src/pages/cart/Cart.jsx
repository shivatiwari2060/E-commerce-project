import React, { useContext } from "react";
import { Context } from "../../context/Context";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, setCart } = useContext(Context);

  const increaseQuantity = (productId) => {
    setCart((prevCart) => {
      return prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      );
    });
  };

  const decreaseQuantity = (productId) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) =>
          item.id === productId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  return (
    <div className="p-6">
      <h1 className="text-center text-[40px] font-semibold">
        Your Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <p>Your shopping cart is empty</p>
      ) : (
        <div className="mx-auto max-w-5xl">
          <div className="">
            {cart.map((item) => {
              return (
                <div
                  key={item.id}
                  className="flex justify-between items-center mb-4"
                >
                  <div className="flex items-center">
                    <img
                      src={item.images}
                      alt={item.name}
                      className="w-full h-[100px] object-cover mr-4"
                    />
                    <div>
                      <h2 className="text-lg font-semibold">{item.name}</h2>
                      <p className="text-gray-600">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      -
                    </button>
                    <span className="mx-2">{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-4 text-red-500"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-right border  ml-auto w-fit p-4 border-gray-300">
            <h2 className="text-xl font-semibold ">Cart Summary</h2>
            <p>Total Items: {totalItems}</p>
            <p>Total Price: ${totalPrice.toFixed(2)}</p>
            <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded ">
              Checkout
            </button>
          </div>
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Thank you for shopping with us! Your total is $
              {totalPrice.toFixed(2)}.
            </p>
            <div className="mt-5">
              <Link to="/home" className="bg-black/40 rounded px-4 py-2 ">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

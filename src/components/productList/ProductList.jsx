import React, { useContext } from "react";
import { MdOutlineHorizontalRule } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { Context } from "../../context/Context";
import { Link, useNavigate } from "react-router-dom";

const ProductList = () => {
  const { listOfProducts, setListOfProducts, loading, setLoading, addToCart } =
    useContext(Context);
  const navigate = useNavigate();
  const limitedProducts = listOfProducts.slice(0, 10);

  return (
    <div>
      <div className="mx-auto  mt-6 ">
        <p className="text-gray-400 text-[14px] flex justify-center">
          MADE THE HARD WAY
        </p>
        <h2 className="text-[26px] flex justify-center mt-3">
          FEATURED CATEGORIES
        </h2>
        <div className="flex justify-center items-center ">
          <MdOutlineHorizontalRule className="text-2xl text-gray-400" />
          <RxCross2 className="text-2xl text-2xl text-gray-400" />
          <MdOutlineHorizontalRule className="text-2xl text-2xl text-gray-400 " />
        </div>

        <p className=" text-center mt-4 ">
          Basel & Co. is a powerful eCommerce theme for Shopify. Visit <br />
          our shop page to see all main features for
          <Link
            to="/explore-more"
            className="pl-2 text-red-500 underline"
            style={{ color: "#1BABA2" }}
          >
            Your Shop
          </Link>
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 ">
        {limitedProducts.length > 0 ? (
          limitedProducts.map((product) => (
            <div
              key={product.id}
              className="border p-4 rounded-lg shadow-lg m-4 h-[400px] flex justify-center flex-col"
            >
              <img
                src={product.images}
                alt={product.name}
                className="w-full h-48 object-cover mb-4 hover:scale-105 transition-transform duration-300 rounded-lg"
              />
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">
                {product.description.slice(0, 100)}...
              </p>
              <div className="flex justify-between items-center">
                <p className="text-red-500 font-bold">
                  ${product.price.toFixed(2)}
                </p>
                <button
                  className="bg-black/60 rounded px-4 py-2"
                  onClick={() => {
                    addToCart(product);
                    navigate("/cart");
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        ) : loading ? (
          <div className="text-center text-gray-500">Loading products...</div>
        ) : (
          <div className="text-center text-gray-500">No products available</div>
        )}
      </div>
    </div>
  );
};

export default ProductList;

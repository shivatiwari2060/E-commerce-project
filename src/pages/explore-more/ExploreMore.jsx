import React, { useContext, useEffect, useState } from "react";
import { Context } from "../../context/Context";
import { Box, CircularProgress, Slider, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Header from "../../components/header/SecondHeader";

const Products = () => {
  const { listOfProducts, setListOfProducts, loading, addToCart } =
    useContext(Context);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 3000]);
  const navigate = useNavigate();
  const filterProducts = listOfProducts.filter(
    (product) =>
      (selectedCategory === "all" || product.category === selectedCategory) &&
      product.price >= priceRange[0] &&
      product.price <= priceRange[1]
  );
  if (loading) {
    return (
      <Box display="flex" flexDirection={"column"} mt={4} alignItems={"center"}>
        <CircularProgress />
        <Typography>Loading products...!</Typography>
      </Box>
    );
  }

  return (
    <div>
      <Header />

      <div className="flex">
        <div className="md:w-1/4 bg-gray-100 p-4 hidden lg:w-1/4 md:block lg:block">
          <h2 className="text-lg font-semibold mb-4">Filter Options</h2>
          <div className="mb-4">
            <label htmlFor="">Price Range</label>

            <Slider
              min={0}
              value={priceRange}
              aria-label="Default"
              valueLabelDisplay="auto"
              max={3000}
              onChange={(e, newValue) => {
                setPriceRange(newValue);
              }}
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Category</label>
            <select
              className="w-full p-2 border rounded"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
              }}
            >
              <option value="all">All</option>
              <option value="smartphones">Smartphones</option>
              <option value="laptops">Laptops</option>
              <option value="fragrances">Fragrances</option>
              <option value="skincare">Skincare</option>
              <option value="groceries">Groceries</option>
              <option value="home-decoration">Home Decoration</option>
              <option value="furniture">Furniture</option>
              <option value="tops">Tops</option>
              <option value="womens-dresses">Women's Dresses</option>
              <option value="womens-shoes">Women's Shoes</option>
              <option value="mens-shirts">Men's Shirts</option>
              <option value="mens-shoes">Men's Shoes</option>
              <option value="mens-watches">Men's Watches</option>
              <option value="womens-watches">Women's Watches</option>
              <option value="womens-bags">Women's Bags</option>
              <option value="womens-jewellery">Women's Jewellery</option>
            </select>
          </div>
        </div>
        <div className="md:w-3/4 lg:3/4 w-full">
          <h1 className="text-2xl font-bold mb-4 flex text-center whitespace-nowrap justify-center">
            New Products
          </h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3">
            {filterProducts.length > 0 ? (
              filterProducts.map((product) => {
                return (
                  <div key={product?.id}>
                    <div className="p-4  shadow-lg border m-3">
                      <div>
                        <img
                          src={product?.images}
                          alt=""
                          className="h-[300px] w-[300px]"
                        />
                      </div>
                      <div>
                        <p className="text-[14px]">
                          {product?.description.slice(0, 100)}...
                        </p>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-red-500 font-bold">
                          ${product?.price.toFixed(2)}
                        </p>
                        <button
                          className="bg-black/60 rounded px-4 py-2 "
                          onClick={() => {
                            addToCart(product);
                            navigate("/cart");
                          }}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-center text-gray-500">
                No products match the selected filters.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;

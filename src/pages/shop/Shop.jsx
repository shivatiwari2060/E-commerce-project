import React, { useContext, useState } from "react";
import { Context } from "../../context/Context";
import Header from "../../components/header/SecondHeader";
import Footer from "../../components/footer/Footer";

const Shop = () => {
  const { listOfProducts } = useContext(Context);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = listOfProducts.filter((product) => {
    return product.title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div>
      <Header />
      <div className="p-4 container w-[1024px] mx-auto">
        <input
          type="text"
          onChange={(e) => setSearchTerm(e.target.value)}
          value={searchTerm}
          placeholder="Search for products..."
          className="w-1/4 p-2 mb-4 border rounded"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="border p-3">
              <img
                src={product.images}
                alt={product.title}
                className="h-48 w-full object-cover"
              />
              <h2 className="font-bold">{product.title}</h2>
              <p>${product.price}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Shop;

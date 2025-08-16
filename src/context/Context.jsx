import { createContext, useEffect, useState } from "react";

export const Context = createContext(null);

const ContextProvider = ({ children }) => {
  const [listOfProducts, setListOfProducts] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [cart, setCart] = useState([]);

  // fetch products

  const fetchListOfProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products");
      if (!response.ok) {
        throw new Error("Failed to fetch products", response.status);
      }
      const res = await response.json();

      setListOfProducts(res?.products);
      if (!res?.products || res.products.length === 0) {
      }
    } catch (err) {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchListOfProducts();
  }, []);
  // fetch news

  const fetchNews = async () => {
    try {
      const response = await fetch("https://dummyjson.com/posts");

      if (!response.ok) {
        throw new Error(`Failed to fetch news: ${response.status}`);
      }

      const data = await response.json();
      setNews(data.posts);

      setNews(data?.posts || []);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  // fetch blogs
  const fetchBlogs = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      if (!response.ok) {
        throw new Error("Failed to fetch blogs", response.status);
      }
      const result = await response.json();
      setBlogs(result);
      setBlogs(result || []);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  //fetch all function
  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      await Promise.all([fetchNews(), fetchBlogs()]);
      setLoading(false);
    };
    fetchAll();
  }, []);

  // for adding and deleting blogss

  const addBlog = (newBlog) => {
    setBlogs((prevBlogs) => [...prevBlogs, newBlog]);
  };
  const deleteBlog = (blogId) => {
    setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog.id !== blogId));
  };

  // for adding to cart

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevCart.map((item) => {
          return item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item;
        });
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // for saving cart in local storage
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (err) {
        console.error("Error parsing cart from localStorage:", err);
        localStorage.removeItem("cart");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // for saving blogs in local storage
  useEffect(() => {
    try {
      const storedBlogs = localStorage.getItem("blogs");
      if (storedBlogs) {
        setBlogs(JSON.parse(storedBlogs));
      }
    } catch (err) {
      console.error("Error saving blogs to localStorage:", err);
      localStorage.removeItem("blogs");
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }, [blogs]);

  return (
    <Context.Provider
      value={{
        listOfProducts,
        setListOfProducts,
        news,
        setNews,
        loading,
        setLoading,
        heroCount,
        setHeroCount,
        playStatus,
        setPlayStatus,
        blogs,
        setBlogs,
        addBlog,
        deleteBlog,
        addToCart,
        cart,
        setCart,
      }}
    >
      {children}
    </Context.Provider>
  );
};
export default ContextProvider;

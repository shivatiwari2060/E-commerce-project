import React, { useContext, useState } from "react";
import SecondHeader from "../../components/header/SecondHeader";
import { Context } from "../../context/Context";
import BlogImage from "../../assets/blog.jpeg";
import Footer from "../../components/footer/Footer";
import AddBlog from "./AddBlog";

const Blog = () => {
  const { blogs, setBlogs, addBlog, deleteBlog } = useContext(Context);
  const [newBlogTitle, setNewBlogTitle] = useState("");
  const [newBlogBody, setNewBlogBody] = useState("");

  const handleAdd = () => {
    if (!newBlogTitle) return alert("Please enter a title");
    const newBlog = {
      id: blogs.length + 1,
      title: newBlogTitle,
      body: newBlogBody,
    };
    addBlog(newBlog);
    setNewBlogTitle("");
    setNewBlogBody("");
  };

  return (
    <div>
      <SecondHeader />

      {blogs?.length > 0 ? (
        blogs.map((blog) => {
          return (
            <div key={blog.id}>
              <div className="grid grid-cols-1 md:cols-2 lg:grid-cols-3">
                <div className="col-span-2 p-6">
                  <h2 className="text-2xl font-bold mb-4">{blog.title}</h2>
                  <p className="text-gray-700 mb-4">{blog.body}</p>
                  <span className="text-sm text-gray-500">
                    Posted on {new Date().toLocaleDateString()}
                  </span>
                  <button
                    className="mt-4 bg-red-500 rounded px-2 py-1 text-white hover:bg-red-600 ml-2"
                    onClick={() => {
                      deleteBlog(blog.id);
                    }}
                  >
                    Delete
                  </button>
                </div>

                <div className="col-span-1 p-6">
                  <img
                    src={BlogImage}
                    alt={blog.title}
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>
            </div>
          );
        })
      ) : (
        <h2>Blogs Unvailable</h2>
      )}
      <AddBlog
        handleAdd={handleAdd}
        newBlogTitle={newBlogTitle}
        newBlogBody={newBlogBody}
        setNewBlogTitle={setNewBlogTitle}
        setNewBlogBody={setNewBlogBody}
      />
      <Footer />
    </div>
  );
};

export default Blog;

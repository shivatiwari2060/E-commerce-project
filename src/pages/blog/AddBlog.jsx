import React from "react";

const AddBlog = ({ handleAdd,newBlogTitle,newBlogBody,setNewBlogTitle,setNewBlogBody }) => {
  return (
    <div>
      <div className="max-w-5xl mx-auto  mt-1  p-20 flex flex-col border border-gray-300">
        <input
          type="text"
          placeholder="title"
          value={newBlogTitle}
          onChange={(e) => setNewBlogTitle(e.target.value)}
          className="mb-4 p-2 border border-gray-300 rounded w-full"
        />
        <textarea
          placeholder="Write your blog here..."
          value={newBlogBody}
          onChange={(e) => setNewBlogBody(e.target.value)}
          className="mb-4 p-2 border border-gray-300 rounded w-full"
        ></textarea>
        <div className="text-center">
          {" "}
          <button
            onClick={() => {
              handleAdd();
            }}
            className="bg-green-500 rounded px-2 py-1 w-fit hover:bg-green-600"
          >
            Add Blog
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddBlog;

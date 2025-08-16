import React, { useContext } from "react";
import { Context } from "../../context/Context";

const LatestNews = () => {
  const { news, setNews } = useContext(Context);

  return (
    <div>
      <h1 className="uppercase text-center mt-5 text-[50px]">Latest News</h1>
      <div className="mb-3">
        {news.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2  gap-3  mx-12 ">
            {news.splice(5, 6).map((item) => {
              return (
                <div key={item.id}>
                  <div className="shadow shadow-lg  bg-white p-4">
                    <h2>{item?.title}</h2>
                    <p className="text-gray-500">
                      {item?.body?.split("").length > 100
                        ? item.body.split("").slice(0, 100).join("") + "..."
                        : item.body}
                    </p>
                    <p className="">
                      {item?.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="mr-28 bg-blue-400 rounded-sm"
                        >
                          #{tag.trim()}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-gray-500">No news available</p>
        )}
      </div>
      <div className="text-center">
        <button className="mt-4 bg-blue-500 rounded-sm px-4 py-3 tranition-all duration-150 hover:bg-white border border-blue-500 ">
          Load More Post
        </button>
      </div>
    </div>
  );
};

export default LatestNews;

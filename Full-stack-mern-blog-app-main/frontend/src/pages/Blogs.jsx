import Hero from "../components/Hero";
import BlogCard from "../components/BlogCard";
import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

const Blogs = () => {
  const { blogData } = useContext(StoreContext);

  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return "Date not available";
    const date = new Date(dateString);
    return isNaN(date) ? "Date not available" : date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div>
      <Hero />
      <h1 className="text-3xl text-center font-bold my-6">All Blogs</h1>
      <p className="text-base px-3 sm:text-lg leading-6 max-w-2xl mx-auto">
        Welcome to our blog, where we explore the latest trends in web development,
        programming, and technology. Here, you'll find tutorials, tips, and insights
        to help you build modern, efficient, and scalable web applications.
        Whether you're a beginner learning the MERN stack or an experienced developer
        looking for advanced techniques, our articles are designed to provide
        practical knowledge you can apply immediately.
      </p>
      <div className="grid my-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-3 sm:px-4">
        {blogData.map((blog, index) => (
          <BlogCard
            key={index}
            id={blog.id}
            title={blog.title}
            image={blog.image}
            category={blog.category}
            author_name={blog.author.name}
            author_image={blog.author.image}
            date={formatDate(blog.createdAt)} // formatted date
          />
        ))}
      </div>
    </div>
  );
};

export default Blogs;

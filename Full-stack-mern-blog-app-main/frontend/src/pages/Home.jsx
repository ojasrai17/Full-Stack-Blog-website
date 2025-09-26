import Hero from "../components/Hero";
import LatestBlogs from "../components/LatestBlogs";

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestBlogs />   {/* Only this component should render blog posts on the home page */}
    </div>
  );
};

export default Home;
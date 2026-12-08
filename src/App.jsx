import { useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchBlogs } from "./redux/blogSlice";
import useFilteredBlogs from "./hooks/useFilteredBlogs";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import AddBlogForm from "./components/AddBlogForm";
import BlogList from "./components/BlogList";
import BlogStats from "./components/BlogStats";

function App() {
  const dispatch = useDispatch();
  const searchRef = useRef(null);

  // Read everything we need from the store (now including loading and error)
  const items = useSelector((state) => state.blogs.items);
  const searchText = useSelector((state) => state.blogs.searchText);
  const category = useSelector((state) => state.blogs.category);
  const loading = useSelector((state) => state.blogs.loading);
  const error = useSelector((state) => state.blogs.error);

  const filteredBlogs = useFilteredBlogs(items, searchText, category);

  // When the page loads: focus the search box and fetch the blogs
  useEffect(() => {
    searchRef.current.focus();
    dispatch(fetchBlogs(false)); // false = do not fail
  }, [dispatch]);

  return (
    <div className="container">
      <Header />
      <SearchBar inputRef={searchRef} />
      <AddBlogForm />

      {/* Two buttons to test the async part */}
      <button onClick={() => dispatch(fetchBlogs(false))}>Reload Blogs</button>{" "}
      <button className="delete-btn" onClick={() => dispatch(fetchBlogs(true))}>
        Test Error
      </button>

      {/* Show a message while loading */}
      {loading && <p className="message">Loading blogs...</p>}

      {/* Show the error message if something failed */}
      {error && <p className="message error">{error}</p>}

      {/* Show stats and list only when not loading and no error */}
      {!loading && !error && (
        <>
          <BlogStats blogs={filteredBlogs} />
          <BlogList blogs={filteredBlogs} />
        </>
      )}
    </div>
  );
}

export default App;
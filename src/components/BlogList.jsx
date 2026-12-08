import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { deleteBlog, toggleFeatured } from "../redux/blogSlice";
import BlogCard from "./BlogCard";
// BlogList now only needs the blogs to show. It handles delete/favorite itself.
function BlogList({ blogs }) {
  const dispatch = useDispatch();

  // useCallback is still here so React.memo on BlogCard keeps working
  const handleDelete = useCallback(
    (id) => dispatch(deleteBlog(id)),
    [dispatch]
  );

  const handleToggle = useCallback(
    (id) => dispatch(toggleFeatured(id)),
    [dispatch]
  );

  if (blogs.length === 0) {
    return <p className="message">No blogs found.</p>;
  }
  return (
    <div className="blog-list">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          onDelete={handleDelete}
          onToggleFeatured={handleToggle}
        />
      ))}
    </div>
  );
}

export default BlogList;
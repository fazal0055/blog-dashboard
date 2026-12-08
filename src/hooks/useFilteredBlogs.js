import { useMemo } from "react";

// It takes the blogs, the search text and the category, and returns the matching blogs.
function useFilteredBlogs(blogs, searchText, category) {
  // useMemo remembers the last answer.
  // It only recalculates when blogs, searchText or category change.
  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchSearch = blog.title
        .toLowerCase()
        .includes(searchText.toLowerCase());
 
      const matchCategory = category === "All" || blog.category === category;

      // Keep the blog only if both are true
      return matchSearch && matchCategory;
    });
  }, [blogs, searchText, category]); // the dependency list

  return filteredBlogs;
}

export default useFilteredBlogs;
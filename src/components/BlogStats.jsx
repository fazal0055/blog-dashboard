// Shows small summary numbers about the blogs it receives
function BlogStats({ blogs }) {
  // length = how many items are in the array
  const total = blogs.length;

  // filter() keeps only the featured blogs, then we count them
  const featuredCount = blogs.filter((blog) => blog.featured).length;

  // reduce() adds up all the reading times, starting from 0
  const totalTime = blogs.reduce((sum, blog) => sum + blog.readingTime, 0);

  return (
    <div className="stats">
      <p>Total Blogs: {total}</p>
      <p>Featured: {featuredCount}</p>
      <p>Total Reading Time: {totalTime} min</p>
    </div>
  );
}

export default BlogStats;
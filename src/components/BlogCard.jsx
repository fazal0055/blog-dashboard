import React from "react";

// Now the card also receives two functions: onDelete and onToggleFeatured
function BlogCard({ blog, onDelete, onToggleFeatured }) {
  // This line helps us see memo working in the console. It will log every time a card is redrawn.
  console.log("Rendering card:", blog.title);

  return (
    <div className="card">
      <h3>{blog.title}</h3>
      <p>Category: {blog.category}</p>
      <p>Author: {blog.author}</p>
      <p>Reading time: {blog.readingTime} min</p>
      <p>Featured: {blog.featured ? "Yes" : "No"}</p>

      <div className="card-buttons">
        {/* We send this blog's id back to App so it knows which blog to change */}
        <button onClick={() => onToggleFeatured(blog.id)}>
          {blog.featured ? "Unfavorite" : "Favorite"}
        </button>
        <button className="delete-btn" onClick={() => onDelete(blog.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

// React.memo = "only redraw this card if its props really changed"
export default React.memo(BlogCard);
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBlog } from "../redux/blogSlice";

function AddBlogForm() {
  const dispatch = useDispatch();

  // These 4 are only for the form boxes, so normal useState is fine here
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [readingTime, setReadingTime] = useState("");
  const [category, setCategory] = useState("React");

  const handleAdd = () => {
    // Do not allow empty fields
    if (title === "" || author === "" || readingTime === "") {
      alert("Please fill all fields");
      return;
    }

    // Send the addBlog action with the new blog as the payload
    dispatch(
      addBlog({
        id: Date.now(), // current time in milliseconds = a simple unique id
        title: title,
        category: category,
        author: author,
        readingTime: Number(readingTime), // input gives text, so convert to number
        featured: false,
      })
    );

    // Clear the form boxes
    setTitle("");
    setAuthor("");
    setReadingTime("");
  };

  return (
    <div className="add-form">
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <input
        type="number"
        placeholder="Reading time"
        value={readingTime}
        onChange={(e) => setReadingTime(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="React">React</option>
        <option value="Redux">Redux</option>
        <option value="Node">Node</option>
      </select>
      <button onClick={handleAdd}>Add Blog</button>
    </div>
  );
}

export default AddBlogForm;
import { useSelector, useDispatch } from "react-redux";
import { setSearchText, setCategory } from "../redux/blogSlice";

// Props are gone now. Only inputRef stays, because the focus feature needs it.
function SearchBar({ inputRef }) {
  // dispatch = the tool to send actions to the store
  const dispatch = useDispatch();

  // useSelector = the tool to read data from the store
  const searchText = useSelector((state) => state.blogs.searchText);
  const category = useSelector((state) => state.blogs.category);

  return (
    <div className="search-bar">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search blogs by title..."
        value={searchText}
        // On every key press, send the setSearchText action with the typed text
        onChange={(e) => dispatch(setSearchText(e.target.value))}
      />

      <select
        value={category}
        onChange={(e) => dispatch(setCategory(e.target.value))}
      >
        <option value="All">All</option>
        <option value="React">React</option>
        <option value="Redux">Redux</option>
        <option value="Node">Node</option>
      </select>
    </div>
  );
}

export default SearchBar;
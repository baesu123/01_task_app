import "./Tag.css";

export default function Tag({ tagName, selectTag, selected, disbled }) {
  const tagStyle = {
    HTML: { backgroundColor: "#d45e0e" },
    CSS: { backgroundColor: "#d415d4" },
    JavaScript: { backgroundColor: "#ffd12c" },
    React: { backgroundColor: "#4cdafc" },
    default: { backgroundColor: "#f9f9f9" },
  };
  return (
    <button
      disabled={disbled}
      style={selected ? tagStyle[tagName] : tagStyle.default}
      type="button"
      className="tag"
      onClick={() => {
        selectTag(tagName);
      }}
    >
      {tagName}
    </button>
  );
}

import "./Tag.css";

export default function Tag({ tagName, selectTag, selected, disabled }) {
  const tagStyle = {
    HTML: { backgroundColor: "#d45e0e" },
    CSS: { backgroundColor: "#d415d4" },
    JavaScript: { backgroundColor: "#ffd12c" },
    React: { backgroundColor: "#4cdafc" },
    default: { backgroundColor: "#f9f9f9" },
  };
  return (
    <button
      style={selected ? tagStyle[tagName] : tagStyle.default}
      type="button"
      className="tag"
      onClick={disabled ? () => {} : () => selectTag(tagName)}
    >
      {tagName}
    </button>
  );
}

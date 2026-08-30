function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <label className="search__label" htmlFor="search">
        Search
      </label>
      <input
        className="search__input"
        id="search"
        type="search"
        value={value}
        onChange={onChange}
        placeholder="Search products"
      />
    </div>
  );
}

export default SearchBar;

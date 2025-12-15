// import styles from "./searchBarStyles";
import searchicon from "./searchicon.png";

const SearchBar = () => {
    return (
        <div className="searchbar">
            <input type="text" placeholder="I'm looking for..." />
            <img src={searchicon} alt="search icon" />
        </div>
    );
};

export default SearchBar;

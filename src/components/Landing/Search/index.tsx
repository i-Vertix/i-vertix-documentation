import React from 'react';
import SearchBar from '@theme/SearchBar';
import styles from './styles.module.css';
import SearchIcon from "./search.svg";

// The local search bar of the navbar, shown as the large search field of the landing page:
// results open below the field and "See all results" leads to the search page.
const Search = () => {
    return (
        <section className={styles.container}>
            <div className={styles.searchContainer}>
                <SearchIcon />
                <SearchBar />
            </div>
        </section>
    );
};

export default Search;

import React from 'react'

function SearchBar() {
    const search = useSelector((state) => state.products.search);

    return (
        <input
            type="text"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            placeholder="Search products..."
        />
    )
}

export default SearchBar

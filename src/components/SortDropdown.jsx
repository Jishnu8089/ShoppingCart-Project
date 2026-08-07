import React from 'react'

function SortDropdown() {
    return (
        <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
        >
            <option value="">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name (A–Z)</option>
        </select>
    )
}

export default SortDropdown

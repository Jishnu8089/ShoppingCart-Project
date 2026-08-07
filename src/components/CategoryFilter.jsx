import React from 'react'

function CategoryFilter() {
    return (
        <select
            value={category}
            onChange={(e) => dispatch(setCategory(e.target.value))}
        >
            <option>All</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home</option>
        </select>
    )
}

export default CategoryFilter

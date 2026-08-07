import React from 'react'

function PriceFilter() {
    return (
        <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={priceRange}
            onChange={(e) => dispatch(setPriceRange(e.target.value))}
        />
    )
}

export default PriceFilter

function FilterPanel() {
  return (
    <>
      <SearchBar />
      <CategoryFilter />
      <PriceFilter />
      <SortDropdown />

      <button onClick={() => dispatch(resetFilters())}>
        Reset Filters
      </button>
    </>
  );
}
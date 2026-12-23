function Filters({ filters, onFilterChange, onClearFilters }) {
return ( <div className="card shadow-sm mb-4"> <div className="card-body"> <h2 className="h5 mb-3">Filter Transactions</h2>


    <div className="row g-3">
      <div className="col-md-4">
        <label className="form-label">Category</label>

        <select
          className="form-select"
          value={filters.category}
          onChange={(event) =>
            onFilterChange("category", event.target.value)
          }
        >
          <option value="all">All Categories</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Salary">Salary</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="col-md-4">
        <label className="form-label">From Date</label>

        <input
          type="date"
          className="form-control"
          value={filters.startDate}
          onChange={(event) =>
            onFilterChange("startDate", event.target.value)
          }
        />
      </div>

      <div className="col-md-4">
        <label className="form-label">To Date</label>

        <input
          type="date"
          className="form-control"
          value={filters.endDate}
          onChange={(event) =>
            onFilterChange("endDate", event.target.value)
          }
        />
      </div>
    </div>

    <button
      type="button"
      className="btn btn-outline-secondary mt-3"
      onClick={onClearFilters}
    >
      Clear Filters
    </button>
  </div>
</div>


);
}

export default Filters;

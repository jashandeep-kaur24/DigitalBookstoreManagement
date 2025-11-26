import React, { useState } from 'react';

const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

const BookSearchAndFilter = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [rating, setRating] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    onSearch({ searchTerm, rating: Number(rating) });
  };

  return (
    <div className="mb-4">
      <form
        onSubmit={handleSubmit}
        className="d-flex gap-3 align-items-center mb-3"
      >
        <div className="flex-grow-1 position-relative">
          <div className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary">
            <SearchIcon />
          </div>
          <input
            type="text"
            className="form-control ps-5"
            placeholder="Search books..."
            aria-label="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* --- Rating Filter Group --- */}
        <select
          className="form-select w-auto"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          aria-label="Filter by rating"
        >
          <option value="0">All Ratings</option>
M         <option value="5">5★ </option>
          <option value="4">4★ </option>
          <option value="3">3★ </option>
          <option value="2">2★ </option>
          <option value="1">1★ </option>
        </select>

        <button
          type="submit"
          className="btn btn-custom-light-green fw-medium px-4"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default BookSearchAndFilter;
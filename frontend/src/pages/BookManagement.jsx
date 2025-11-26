import React from 'react';
import { useState, useEffect } from 'react';
import bookService from '../services/Bookservice.js';
import BookCard from '../components/BookCard.jsx';

import BookSearchAndFilter from '../components/BookSearchandfilter.jsx';

const Book = () => {
  const [books, setBooks] = useState([]);
  const [allBooks, setAllBooks] = useState([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const getBookAverageRating = (book) => {
    if (!book.reviews || !book.reviews.$values || book.reviews.$values.length === 0) {
      return 0;
    }
    const ratings = book.reviews.$values.map(review => review.rating);
    const average = ratings.reduce((acc, curr) => acc + curr, 0) / ratings.length;
    return average;
  };

  const filterBooksByRating = (booksToFilter, rating) => {
    if (rating === 0) return booksToFilter;
    return booksToFilter.filter(book => {
      const avgRating = getBookAverageRating(book);
      
      return avgRating >= rating;
    });
  };

 
  const handleSearch = async (filters) => {
    
    const { searchTerm, rating } = filters;

    try {
      setIsLoading(true); 
      setIsLoading(true);
      let filteredBooks;
      
     
      if (searchTerm && searchTerm.trim() !== '') {
        const response = await bookService.searchBooks(searchTerm);
        filteredBooks = response.data.$values || [];
      } else {
        filteredBooks = [...allBooks];
      }

      
      if (rating > 0) {
        filteredBooks = filterBooksByRating(filteredBooks, rating);
      }

      setBooks(filteredBooks);
      setError(null);
    } catch (error) {
      console.error("Error applying filters:", error);
      setError("Failed to filter books. Please try again.");
    } finally {
      setIsLoading(false); 
      setIsLoading(false); 
    }
  };

  

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setIsLoading(true);
        const response = await bookService.getBooks();
console.log("API response:", response);
        const booksData = response.data.$values || [];
        console.log("Fetched books:", booksData);
        setBooks(booksData);
        setAllBooks(booksData);
        setError(null);
      } catch (error) {
        console.error("Error fetching books:", error);
        setError("Failed to load books. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className="container my-5">
      
     
      <BookSearchAndFilter 
        onSearch={handleSearch} 
      />
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {isLoading ? (
        <p className="text-center">Loading books...</p>
      ) : books.length === 0 ? (
        <p className="text-center">No books found.</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {books.map((book) => (
            <div className="col" key={book.bookId}>
              <BookCard book={book} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Book;
using DigitalBookStore.Models;
using DigitalBookStore.Repositories;

namespace DigitalBookStore.Services
{
    public class AuthorService : IAuthorService
    {
        private readonly IAuthorRepository _authorRepository;

        public AuthorService(IAuthorRepository authorRepository)
        {
            _authorRepository = authorRepository;
        }

        public async Task<Author> GetAuthorByIdAsync(int id)
        {
            return await _authorRepository.GetAuthorByIdAsync(id);
        }

        public async Task<Author> GetAuthorByNameAsync(string name)
        {
            return await _authorRepository.GetAuthorByNameAsync(name);
        }

        public async Task<IEnumerable<Author>> GetAllAuthorsAsync()
        {
            return await _authorRepository.GetAllAuthorsAsync();
        }

        public async Task<Author> AddAuthorAsync(Author author)
        {
            await _authorRepository.AddAuthorAsync(author);
            await _authorRepository.SaveChangesAsync();
            return author;
        }

        public async Task<Author> UpdateAuthorAsync(Author author)
        {
            var existingAuthor = await _authorRepository.GetAuthorByIdAsync(author.AuthorId);
            if (existingAuthor == null)
            {
                return null;
            }

            // Update properties
            existingAuthor.AuthorName = author.AuthorName;
            existingAuthor.DateOfBirth = author.DateOfBirth;
            existingAuthor.PublishedBooksCount = author.PublishedBooksCount;

            await _authorRepository.UpdateAuthorAsync(existingAuthor);
            await _authorRepository.SaveChangesAsync();
            return existingAuthor;
        }

        public async Task<bool> DeleteAuthorAsync(int id)
        {
            var author = await _authorRepository.GetAuthorByIdAsync(id);
            if (author == null)
            {
                return false;
            }

            await _authorRepository.DeleteAuthorAsync(id);
            await _authorRepository.SaveChangesAsync();
            return true;
        }
    }
}
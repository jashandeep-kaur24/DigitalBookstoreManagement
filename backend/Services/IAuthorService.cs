using DigitalBookStore.Models;

namespace DigitalBookStore.Services
{
    public interface IAuthorService
    {
        Task<Author> GetAuthorByIdAsync(int id);
        Task<Author> GetAuthorByNameAsync(string name);
        Task<IEnumerable<Author>> GetAllAuthorsAsync();
        Task<Author> AddAuthorAsync(Author author);
        Task<Author> UpdateAuthorAsync(Author author);
        Task<bool> DeleteAuthorAsync(int id);
    }
}
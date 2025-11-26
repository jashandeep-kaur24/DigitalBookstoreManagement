using DigitalBookStore.Models;

namespace DigitalBookStore.Repositories
{
    public interface IAuthorRepository
    {
        Task<Author> GetAuthorByIdAsync(int id);
        Task<Author> GetAuthorByNameAsync(string name);
        Task<IEnumerable<Author>> GetAllAuthorsAsync();
        Task AddAuthorAsync(Author author);
        Task UpdateAuthorAsync(Author author);
        Task DeleteAuthorAsync(int id);
        Task SaveChangesAsync();
    }
}
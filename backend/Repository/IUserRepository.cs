using DigitalBookStore.Models;

namespace DigitalBookStore.Repository
{
    public interface IUserRepository
    {
        Task<User> FindUserByEmail(string email);
        Task AddUser(User user);
        Task<User> FindUserByEmailAndPassword(string email, string password);
        Task UpdateUser(User user);
        Task<bool> DeleteUser(int userId);
        Task<List<User>> GetAllUsers();

    }
}

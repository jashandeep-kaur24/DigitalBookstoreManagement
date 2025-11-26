using DigitalBookStore.Models;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace DigitalBookStore.Services
{
    public interface IUserService
    {
        Task<bool> RegisterUser(User user);
        Task<User> FindUserByEmailAndPassword(string email, string password);
        Task<bool> UpdateUser(User user);
        Task<bool> DeleteUser(int userId);
        Task<List<User>> GetAllUsers();
        
        //[Authorize(Roles = "admin")]
        int GetCurrentUserId(ClaimsPrincipal user);
    }
}

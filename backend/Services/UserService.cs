using DigitalBookStore.Models;
using DigitalBookStore.Repository;
using System.Security.Claims;

namespace DigitalBookStore.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository userRepo;

        public UserService(IUserRepository userRepository)
        {
            userRepo = userRepository;
        }

        public Task<User> FindUserByEmailAndPassword(string email, string password)
        {
            return userRepo.FindUserByEmailAndPassword(email, password);
        }

        public async Task<bool> RegisterUser(User user)
        {
            var existingUser= await userRepo.FindUserByEmail(user.Email);
            if (existingUser != null) return false;

            await userRepo.AddUser(user);
            return true;
        }

        public async Task<bool> UpdateUser(User user)
        {
            var existingUser = await userRepo.FindUserByEmail(user.Email);
            if (existingUser == null) 
                return false;
            existingUser.Name = user.Name;
            existingUser.Role = user.Role;
            if (!string.IsNullOrWhiteSpace(user.Password))
                existingUser.Password = BCrypt.Net.BCrypt.HashPassword(user.Password);
            await userRepo.UpdateUser(existingUser);
            return true;
        }

        public async Task<bool> DeleteUser(int userId)
        {
            return await userRepo.DeleteUser(userId);
        }

        public async Task<List<User>> GetAllUsers()
        {
            return await userRepo.GetAllUsers();
        }

        public int GetCurrentUserId(ClaimsPrincipal user)
        {
            var userIdClaim = user.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (userIdClaim == null)
            {
                throw new UnauthorizedAccessException("User is not authenticated.");
            }
            return int.Parse(userIdClaim);
        }
    }
}


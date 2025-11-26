using System.ComponentModel.DataAnnotations;

namespace DigitalBookStore.Dto
{
    public class UserRegisterDto
    {
        [Required(ErrorMessage ="Name is required.")]
        public string Name { get; set; }

        [Required(ErrorMessage ="Email is required."), EmailAddress]
        public string Email { get; set; }

        [Required]
        public string Password { get; set; }

        public string Role { get; set; } = "User";

    }
}

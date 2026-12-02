using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.UserDtos
{
    public class LoginUserDto
    {
        [Required]
        public string UserNameOrEmail { get; set; } = string.Empty;
        [Required]
        public string Password { get; set; } = string.Empty;
    }
}

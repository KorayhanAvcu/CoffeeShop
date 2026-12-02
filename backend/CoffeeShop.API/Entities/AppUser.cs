using Microsoft.AspNetCore.Identity;

namespace CoffeeShop.API.Entities
{
    public class AppUser : IdentityUser<int>
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
    }
}

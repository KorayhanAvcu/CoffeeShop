using CoffeeShop.API.DTOs.UserDtos;
using CoffeeShop.API.Entities;

namespace CoffeeShop.API.Services.JwtServices
{
    public interface IJwtService
    {
        Task<LoginResponseDto> GenerateTokenAsync(AppUser user);
    }
}

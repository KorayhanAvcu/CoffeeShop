using CoffeeShop.API.DTOs.UserDtos;
using CoffeeShop.API.Entities;
using CoffeeShop.API.Options;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace CoffeeShop.API.Services.JwtServices
{
    public class JwtService(UserManager<AppUser> _userManager,
                            IOptions<JwtOptions> _options) : IJwtService
    {
        private readonly JwtOptions _jwtOptions = _options.Value;
        public async Task<LoginResponseDto> GenerateTokenAsync(AppUser user)
        {
            // Tokena yazılacak bilgiler
            var claims = new List<Claim>
            {
                new Claim("id", user.Id.ToString()),
                new Claim("userName", user.UserName!),
                new Claim("email", user.Email!)
            };

            // Kullanıcının rolleri alınıyor.
            var roles = await _userManager.GetRolesAsync(user);
            foreach (var role in roles)
            {
                claims.Add(new Claim(ClaimTypes.Role, role));
            }

            //İmza hazırlığı
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwtOptions.Key));
            var credentials = new SigningCredentials(key,SecurityAlgorithms.HmacSha256);

            //Token Oluşturma
            var expires = DateTime.UtcNow.AddMinutes(_jwtOptions.ExpireInMinutes);

            var token = new JwtSecurityToken(
                issuer: _jwtOptions.Issuer,
                audience: _jwtOptions.Audience,
                claims: claims,
                expires: expires,
                signingCredentials: credentials);

            return new LoginResponseDto
            {
                Token = new JwtSecurityTokenHandler().WriteToken(token),
                ExpireTime = expires
            };
        }
    }
}

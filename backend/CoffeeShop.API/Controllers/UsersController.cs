using CoffeeShop.API.DTOs.UserDtos;
using CoffeeShop.API.Entities;
using CoffeeShop.API.Services.JwtServices;
using Mapster;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController(UserManager<AppUser> _userManager,
                             SignInManager<AppUser> _signInManager,
                             IJwtService _jwtService) : ControllerBase
    {
        [HttpPost("register")]
        public async Task<IActionResult> Register (RegisterUserDto registerUserDto)
        {
            var user = registerUserDto.Adapt<AppUser>();

            var result = await _userManager.CreateAsync(user, registerUserDto.Password);
            if(!result.Succeeded)
            {
                return BadRequest(result.Errors);
            }

            return Ok("Kayıt Başarılı");
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginUserDto loginUserDto)
        {
            var user = await _userManager.FindByEmailAsync(loginUserDto.UserNameOrEmail) ?? await _userManager.FindByNameAsync(loginUserDto.UserNameOrEmail);

            if(user is null)
            {
                return BadRequest("Kullanıcı adı/eposta veya şifre hatalı");
            }

            var result = await _signInManager.CheckPasswordSignInAsync(user, loginUserDto.Password,lockoutOnFailure:true);

            if (result.IsLockedOut)
            {
                return StatusCode(StatusCodes.Status429TooManyRequests,
                    "Çok fazla hatalı deneme. Lütfen 5 dakika sonra tekrar deneyin.");
            }

            if (!result.Succeeded)
            {
                return BadRequest("Kullanıcı adı/e-posta veya şifre hatalı");
            }

            return Ok(await _jwtService.GenerateTokenAsync(user));
        }
    }
}

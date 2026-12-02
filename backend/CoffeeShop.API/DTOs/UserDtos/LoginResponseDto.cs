namespace CoffeeShop.API.DTOs.UserDtos
{
    public class LoginResponseDto
    {
        public string Token { get; set; } = string.Empty;
        public DateTime ExpireTime { get; set; }
    }
}

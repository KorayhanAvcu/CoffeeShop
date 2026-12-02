using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.BannerDtos
{
    public class UpdateBannerDto
    {
        public int Id { get; set; }
        [Required]
        public string Title { get; set; } = string.Empty;
        [Required]
        public string Subtitle { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        [Required]
        public string ImageUrl { get; set; } = string.Empty;
    }
}

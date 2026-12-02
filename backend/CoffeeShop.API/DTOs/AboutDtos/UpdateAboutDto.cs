using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.AboutDtos
{
    public class UpdateAboutDto
    {
        public int Id { get; set; }
        [Required]
        public string Title { get; set; } = string.Empty;
        public string Subtitle { get; set; } = string.Empty;
        [Required]
        public string Story { get; set; } = string.Empty;
        [Required]
        public string Vision { get; set; } = string.Empty;
        [Required]
        public string ImageUrl { get; set; } = string.Empty;
    }
}

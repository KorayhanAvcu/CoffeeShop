using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.ServiceItemDtos
{
    public class UpdateServiceItemDto
    {
        public int Id { get; set; }
        [Required]
        public string Title { get; set; } = string.Empty;
        [Required]
        public string Description { get; set; } = string.Empty;
        public string Icon { get; set; } = string.Empty;
        [Required]
        public string ImageUrl { get; set; } = string.Empty;
    }
}

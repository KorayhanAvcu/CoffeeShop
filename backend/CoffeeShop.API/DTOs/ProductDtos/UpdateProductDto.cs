using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.ProductDtos
{
    public class UpdateProductDto
    {
        public int Id { get; set; }
        [Required]
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        [Range(0.01, 100000)]
        public decimal Price { get; set; }
        public string ImageUrl { get; set; } = string.Empty;
        [Range(1, int.MaxValue)]
        public int CategoryId { get; set; }
    }
}

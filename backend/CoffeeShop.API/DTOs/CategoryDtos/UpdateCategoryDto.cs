using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.CategoryDtos
{
    public class UpdateCategoryDto
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;
    }
}

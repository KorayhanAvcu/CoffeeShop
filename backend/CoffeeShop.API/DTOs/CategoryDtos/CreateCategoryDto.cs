using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.CategoryDtos
{
    public class CreateCategoryDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;
    }
}

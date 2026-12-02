using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.TestimonialDtos
{
    public class UpdateTestimonialDto
    {
        public int Id { get; set; }
        [Required]
        public string ClientName { get; set; } = string.Empty;
        public string Profession { get; set; } = string.Empty;
        [Required]
        public string Comment { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;
    }
}

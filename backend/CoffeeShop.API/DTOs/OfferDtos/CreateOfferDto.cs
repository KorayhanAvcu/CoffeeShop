using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.OfferDtos
{
    public class CreateOfferDto
    {
        [Required, StringLength(50)]
        public string DiscountText { get; set; } = string.Empty;
        [Required, StringLength(150)]
        public string Title { get; set; } = string.Empty;
        [StringLength(500)]
        public string Description { get; set; } = string.Empty;
        [Required, RegularExpression("Home|Reservation", ErrorMessage = "Placement Home ya da Reservation olmalı.")]
        public string Placement { get; set; } = string.Empty;
    }
}

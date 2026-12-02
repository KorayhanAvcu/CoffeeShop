using System.ComponentModel.DataAnnotations;
using CoffeeShop.API.Entities;

namespace CoffeeShop.API.DTOs.ReservationDtos
{
    public class UpdateReservationDto : CreateReservationDto
    {
        public int Id { get; set; }

        [Required, RegularExpression(ReservationStatus.Pattern, ErrorMessage = "Geçersiz durum.")]
        public string Status { get; set; } = string.Empty;
    }
}

using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.ReservationDtos
{
    // Ziyaretçinin gönderebildiği alanlar. Status ve CreatedAt bilerek yok.
    public class CreateReservationDto
    {
        [Required, StringLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        public DateOnly? Date { get; set; }

        [Required]
        public TimeOnly? Time { get; set; }

        [Range(1, 20)]
        public int PersonCount { get; set; }
    }
}

using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.OpenHourDtos
{
    public class UpdateOpenHourDto
    {
        public int Id { get; set; }
        [Required, StringLength(100)]
        public string DayRange { get; set; } = string.Empty;
        [Required, StringLength(100)]
        public string Hours { get; set; } = string.Empty;
    }
}

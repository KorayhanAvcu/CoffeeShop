using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.OpenHourDtos
{
    public class CreateOpenHourDto
    {
        [Required, StringLength(100)]
        public string DayRange { get; set; } = string.Empty;
        [Required, StringLength(100)]
        public string Hours { get; set; } = string.Empty;
    }
}

namespace CoffeeShop.API.DTOs.OpenHourDtos
{
    public class ResultOpenHourDto
    {
        public int Id { get; set; }
        public string DayRange { get; set; } = string.Empty;
        public string Hours { get; set; } = string.Empty;
    }
}

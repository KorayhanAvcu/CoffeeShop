namespace CoffeeShop.API.Entities
{
    public class OpenHour
    {
        public int Id { get; set; }
        public string DayRange { get; set; } = string.Empty;
        public string Hours { get; set; } = string.Empty;
    }
}

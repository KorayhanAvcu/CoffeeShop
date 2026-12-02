namespace CoffeeShop.API.DTOs.AboutDtos
{
    public class ResultAboutDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Subtitle { get; set; } = string.Empty;
        public string Story { get; set; } = string.Empty;
        public string Vision { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;
    }
}

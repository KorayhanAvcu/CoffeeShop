namespace CoffeeShop.API.Entities
{
    public class Testimonial
    {
        public int Id { get; set; }
        public string ClientName { get; set; } = string.Empty;
        public string Profession { get; set; } = string.Empty;
        public string Comment { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;
    }
}

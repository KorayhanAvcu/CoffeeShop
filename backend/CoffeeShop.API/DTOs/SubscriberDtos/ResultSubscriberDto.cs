namespace CoffeeShop.API.DTOs.SubscriberDtos
{
    public class ResultSubscriberDto
    {
        public int Id { get; set; }
        public string Email { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }
}

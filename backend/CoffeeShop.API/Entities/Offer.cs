                                                      namespace CoffeeShop.API.Entities
{
    public class Offer
    {
        public int Id { get; set; }
        public string DiscountText { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Placement { get; set; } = string.Empty;
    }
}

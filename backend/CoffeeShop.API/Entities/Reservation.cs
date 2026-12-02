namespace CoffeeShop.API.Entities
{
    public class Reservation
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public DateOnly Date { get; set; }
        public TimeOnly Time { get; set; }
        public int PersonCount { get; set; }
        public string Status { get; set; } = ReservationStatus.Pending;
        public DateTime CreatedAt { get; set; }
    }

    public static class ReservationStatus
    {
        public const string Pending = "Bekliyor";
        public const string Approved = "Onaylandı";
        public const string Cancelled = "İptal";

        public const string Pattern = Pending + "|" + Approved + "|" + Cancelled;
    }
}

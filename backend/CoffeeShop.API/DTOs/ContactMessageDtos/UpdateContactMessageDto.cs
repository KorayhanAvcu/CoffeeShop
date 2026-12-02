namespace CoffeeShop.API.DTOs.ContactMessageDtos
{
    // Admin ziyaretçinin mesajını değiştiremez, yalnızca okundu durumunu işaretler
    public class UpdateContactMessageDto
    {
        public int Id { get; set; }
        public bool IsRead { get; set; }
    }
}

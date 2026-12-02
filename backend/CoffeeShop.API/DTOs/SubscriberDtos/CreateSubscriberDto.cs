using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.SubscriberDtos
{
    public class CreateSubscriberDto
    {
        [Required, EmailAddress, StringLength(256)]
        public string Email { get; set; } = string.Empty;
    }
}

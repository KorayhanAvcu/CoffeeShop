using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Entities
{
    [Index(nameof(Email), IsUnique = true)]   // aynı e-posta iki kez kaydedilemez
    public class Subscriber
    {
        public int Id { get; set; }

        [MaxLength(256)]
        public string Email { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; }
    }
}

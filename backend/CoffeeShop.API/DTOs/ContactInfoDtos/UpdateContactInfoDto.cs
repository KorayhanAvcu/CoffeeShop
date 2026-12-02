using System.ComponentModel.DataAnnotations;

namespace CoffeeShop.API.DTOs.ContactInfoDtos
{
    public class UpdateContactInfoDto
    {
        public int Id { get; set; }
        [Required, StringLength(250)]
        public string Address { get; set; } = string.Empty;
        [Required, StringLength(30)]
        public string Phone { get; set; } = string.Empty;
        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;
        [StringLength(500)]
        public string Description { get; set; } = string.Empty;
        public string Twitter { get; set; } = string.Empty;
        public string Facebook { get; set; } = string.Empty;
        public string LinkedIn { get; set; } = string.Empty;
        public string Instagram { get; set; } = string.Empty;
    }
}

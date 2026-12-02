using CoffeeShop.API.DTOs.ContactMessageDtos;
using CoffeeShop.API.Services.ContactMessageServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class ContactMessagesController(IContactMessageService _contactMessageService) : ControllerBase
    {
        [AllowAnonymous]
        [HttpPost]
        public async Task<IActionResult> Create(CreateContactMessageDto dto)
        {
            await _contactMessageService.CreateAsync(dto);
            return StatusCode(StatusCodes.Status201Created, "Mesajınız alındı.");
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _contactMessageService.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var message = await _contactMessageService.GetByIdAsync(id);
            return message is null ? NotFound("Mesaj bulunamadı.") : Ok(message);
        }

        [HttpPut]
        public async Task<IActionResult> Update(UpdateContactMessageDto dto)
        {
            return await _contactMessageService.UpdateAsync(dto) ? NoContent() : NotFound("Mesaj bulunamadı.");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            return await _contactMessageService.DeleteAsync(id) ? NoContent() : NotFound("Mesaj bulunamadı.");
        }
    }
}

using CoffeeShop.API.DTOs.ContactInfoDtos;
using CoffeeShop.API.Services.ContactInfoServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class ContactInfosController(IContactInfoService _contactInfoService) : ControllerBase
    {
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _contactInfoService.GetAllAsync());
        }

        [AllowAnonymous]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var contactInfo = await _contactInfoService.GetByIdAsync(id);
            return contactInfo is null ? NotFound("İletişim bilgisi bulunamadı.") : Ok(contactInfo);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateContactInfoDto dto)
        {
            var contactInfo = await _contactInfoService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = contactInfo.Id }, contactInfo);
        }

        [HttpPut]
        public async Task<IActionResult> Update(UpdateContactInfoDto dto)
        {
            return await _contactInfoService.UpdateAsync(dto) ? NoContent() : NotFound("İletişim bilgisi bulunamadı.");
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            return await _contactInfoService.DeleteAsync(id) ? NoContent() : NotFound("İletişim bilgisi bulunamadı.");
        }
    }
}
using CoffeeShop.API.DTOs.AboutDtos;
using CoffeeShop.API.Services.AboutServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class AboutsController(IAboutService _aboutService) : ControllerBase
    {
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _aboutService.GetAllAsync());
        }

        [AllowAnonymous]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var about = await _aboutService.GetByIdAsync(id);
            return about is null ? NotFound("Hakkımızda kaydı bulunamadı.") : Ok(about);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateAboutDto dto)
        {
            var about = await _aboutService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = about.Id }, about);
        }

        [HttpPut]
        public async Task<IActionResult> Update(UpdateAboutDto dto)
        {
            return await _aboutService.UpdateAsync(dto) ? NoContent() : NotFound("Hakkımızda kaydı bulunamadı.");
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            return await _aboutService.DeleteAsync(id) ? NoContent() : NotFound("Hakkımızda kaydı bulunamadı.");
        }
    }
}
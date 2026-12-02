using CoffeeShop.API.DTOs.OpenHourDtos;
using CoffeeShop.API.Services.OpenHourServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class OpenHoursController(IOpenHourService _openHourService) : ControllerBase
    {
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _openHourService.GetAllAsync());
        }

        [AllowAnonymous]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var openHour = await _openHourService.GetByIdAsync(id);
            return openHour is null ? NotFound("Çalışma saati bulunamadı.") : Ok(openHour);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateOpenHourDto dto)
        {
            var openHour = await _openHourService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = openHour.Id }, openHour);
        }

        [HttpPut]
        public async Task<IActionResult> Update(UpdateOpenHourDto dto)
        {
            return await _openHourService.UpdateAsync(dto) ? NoContent() : NotFound("Çalışma saati bulunamadı.");
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            return await _openHourService.DeleteAsync(id) ? NoContent() : NotFound("Çalışma saati bulunamadı.");
        }
    }
}
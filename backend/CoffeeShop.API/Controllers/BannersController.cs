using CoffeeShop.API.DTOs.BannerDtos;
using CoffeeShop.API.Services.BannerServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class BannersController(IBannerService _bannerService) : ControllerBase
    {
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _bannerService.GetAllAsync());
        }

        [AllowAnonymous]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var banner = await _bannerService.GetByIdAsync(id);
            return banner is null ? NotFound("Banner bulunamadı.") : Ok(banner);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateBannerDto dto)
        {
            var banner = await _bannerService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = banner.Id }, banner);
        }

        [HttpPut]
        public async Task<IActionResult> Update(UpdateBannerDto dto)
        {
            return await _bannerService.UpdateAsync(dto) ? NoContent() : NotFound("Banner bulunamadı.");
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            return await _bannerService.DeleteAsync(id) ? NoContent() : NotFound("Banner bulunamadı.");
        }
    }
}
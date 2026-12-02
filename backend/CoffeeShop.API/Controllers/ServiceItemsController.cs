using CoffeeShop.API.DTOs.ServiceItemDtos;
using CoffeeShop.API.Services.ServiceItemServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class ServiceItemsController(IServiceItemService _serviceItemService) : ControllerBase
    {
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _serviceItemService.GetAllAsync());
        }

        [AllowAnonymous]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var serviceItem = await _serviceItemService.GetByIdAsync(id);
            return serviceItem is null ? NotFound("Hizmet bulunamadı.") : Ok(serviceItem);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateServiceItemDto dto)
        {
            var serviceItem = await _serviceItemService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = serviceItem.Id }, serviceItem);
        }

        [HttpPut]
        public async Task<IActionResult> Update(UpdateServiceItemDto dto)
        {
            return await _serviceItemService.UpdateAsync(dto) ? NoContent() : NotFound("Hizmet bulunamadı.");
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            return await _serviceItemService.DeleteAsync(id) ? NoContent() : NotFound("Hizmet bulunamadı.");
        }
    }
}
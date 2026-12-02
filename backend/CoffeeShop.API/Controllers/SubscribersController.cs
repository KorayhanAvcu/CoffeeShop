using CoffeeShop.API.DTOs.SubscriberDtos;
using CoffeeShop.API.Services.SubscriberServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class SubscribersController(ISubscriberService _subscriberService) : ControllerBase
    {
        [AllowAnonymous]
        [HttpPost]
        public async Task<IActionResult> Create(CreateSubscriberDto dto)
        {
            try
            {
                await _subscriberService.CreateAsync(dto);
                return StatusCode(StatusCodes.Status201Created, "Bültene kaydoldunuz.");
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _subscriberService.GetAllAsync());
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            return await _subscriberService.DeleteAsync(id) ? NoContent() : NotFound("Abone bulunamadı.");
        }
    }
}

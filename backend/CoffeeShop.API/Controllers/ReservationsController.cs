using CoffeeShop.API.DTOs.ReservationDtos;
using CoffeeShop.API.Services.ReservationServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]   // varsayılan: kilitli
    public class ReservationsController(IReservationService _reservationService) : ControllerBase
    {
        [AllowAnonymous]           // ziyaretçi yalnızca gönderebilir
        [HttpPost]
        public async Task<IActionResult> Create(CreateReservationDto dto)
        {
            try
            {
                await _reservationService.CreateAsync(dto);
                return StatusCode(StatusCodes.Status201Created, "Rezervasyonunuz alındı.");
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _reservationService.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var reservation = await _reservationService.GetByIdAsync(id);
            return reservation is null ? NotFound("Rezervasyon bulunamadı.") : Ok(reservation);
        }

        [HttpPut]
        public async Task<IActionResult> Update(UpdateReservationDto dto)
        {
            return await _reservationService.UpdateAsync(dto) ? NoContent() : NotFound("Rezervasyon bulunamadı.");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            return await _reservationService.DeleteAsync(id) ? NoContent() : NotFound("Rezervasyon bulunamadı.");
        }
    }
}

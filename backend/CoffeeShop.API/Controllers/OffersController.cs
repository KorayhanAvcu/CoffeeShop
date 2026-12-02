using CoffeeShop.API.DTOs.OfferDtos;
using CoffeeShop.API.Services.OfferServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class OffersController(IOfferService _offerService) : ControllerBase
    {
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _offerService.GetAllAsync());
        }

        [AllowAnonymous]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var offer = await _offerService.GetByIdAsync(id);
            return offer is null ? NotFound("Kampanya bulunamadı.") : Ok(offer);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateOfferDto dto)
        {
            var offer = await _offerService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = offer.Id }, offer);
        }

        [HttpPut]
        public async Task<IActionResult> Update(UpdateOfferDto dto)
        {
            return await _offerService.UpdateAsync(dto) ? NoContent() : NotFound("Kampanya bulunamadı.");
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            return await _offerService.DeleteAsync(id) ? NoContent() : NotFound("Kampanya bulunamadı.");
        }
    }
}
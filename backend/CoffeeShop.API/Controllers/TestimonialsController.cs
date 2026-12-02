using CoffeeShop.API.DTOs.TestimonialDtos;
using CoffeeShop.API.Services.TestimonialServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CoffeeShop.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class TestimonialsController(ITestimonialService _testimonialService) : ControllerBase
    {
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _testimonialService.GetAllAsync());
        }

        [AllowAnonymous]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var testimonial = await _testimonialService.GetByIdAsync(id);
            return testimonial is null ? NotFound("Yorum bulunamadı.") : Ok(testimonial);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateTestimonialDto dto)
        {
            var testimonial = await _testimonialService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = testimonial.Id }, testimonial);
        }

        [HttpPut]
        public async Task<IActionResult> Update(UpdateTestimonialDto dto)
        {
            return await _testimonialService.UpdateAsync(dto) ? NoContent() : NotFound("Yorum bulunamadı.");
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            return await _testimonialService.DeleteAsync(id) ? NoContent() : NotFound("Yorum bulunamadı.");
        }
    }
}
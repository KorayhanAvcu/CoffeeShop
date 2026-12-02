using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.TestimonialDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.TestimonialServices
{
    public class TestimonialService(AppDbContext _context) : ITestimonialService
    {
        public async Task<List<ResultTestimonialDto>> GetAllAsync()
        {
            var testimonialList = await _context.Testimonials.AsNoTracking().ToListAsync();
            return testimonialList.Adapt<List<ResultTestimonialDto>>();
        }

        public async Task<ResultTestimonialDto?> GetByIdAsync(int id)
        {
            var testimonial = await _context.Testimonials.FindAsync(id);
            return testimonial?.Adapt<ResultTestimonialDto>();
        }

        public async Task<ResultTestimonialDto> CreateAsync(CreateTestimonialDto createTestimonialDto)
        {
            var testimonial = createTestimonialDto.Adapt<Testimonial>();
            _context.Testimonials.Add(testimonial);
            await _context.SaveChangesAsync();
            return testimonial.Adapt<ResultTestimonialDto>();
        }

        public async Task<bool> UpdateAsync(UpdateTestimonialDto updateTestimonialDto)
        {
            var testimonial = await _context.Testimonials.FindAsync(updateTestimonialDto.Id);
            if (testimonial is null) return false;

            updateTestimonialDto.Adapt(testimonial);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var testimonial = await _context.Testimonials.FindAsync(id);
            if (testimonial is null) return false;

            _context.Testimonials.Remove(testimonial);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
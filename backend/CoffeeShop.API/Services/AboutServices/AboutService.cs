using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.AboutDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.AboutServices
{
    public class AboutService(AppDbContext _context) : IAboutService
    {
        public async Task<List<ResultAboutDto>> GetAllAsync()
        {
            var aboutList = await _context.Abouts.AsNoTracking().ToListAsync();
            return aboutList.Adapt<List<ResultAboutDto>>();
        }

        public async Task<ResultAboutDto?> GetByIdAsync(int id)
        {
            var about = await _context.Abouts.FindAsync(id);
            return about?.Adapt<ResultAboutDto>();
        }

        public async Task<ResultAboutDto> CreateAsync(CreateAboutDto createAboutDto)
        {
            var about = createAboutDto.Adapt<About>();
            _context.Abouts.Add(about);
            await _context.SaveChangesAsync();
            return about.Adapt<ResultAboutDto>();
        }

        public async Task<bool> UpdateAsync(UpdateAboutDto updateAboutDto)
        {
            var about = await _context.Abouts.FindAsync(updateAboutDto.Id);
            if (about is null) return false;

            updateAboutDto.Adapt(about);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var about = await _context.Abouts.FindAsync(id);
            if (about is null) return false;

            _context.Abouts.Remove(about);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
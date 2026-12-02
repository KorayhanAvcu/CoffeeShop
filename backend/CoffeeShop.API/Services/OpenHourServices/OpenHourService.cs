using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.OpenHourDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.OpenHourServices
{
    public class OpenHourService(AppDbContext _context) : IOpenHourService
    {
        public async Task<List<ResultOpenHourDto>> GetAllAsync()
        {
            var openHourList = await _context.OpenHours.AsNoTracking().ToListAsync();
            return openHourList.Adapt<List<ResultOpenHourDto>>();
        }

        public async Task<ResultOpenHourDto?> GetByIdAsync(int id)
        {
            var openHour = await _context.OpenHours.FindAsync(id);
            return openHour?.Adapt<ResultOpenHourDto>();
        }

        public async Task<ResultOpenHourDto> CreateAsync(CreateOpenHourDto createOpenHourDto)
        {
            var openHour = createOpenHourDto.Adapt<OpenHour>();
            _context.OpenHours.Add(openHour);
            await _context.SaveChangesAsync();
            return openHour.Adapt<ResultOpenHourDto>();
        }

        public async Task<bool> UpdateAsync(UpdateOpenHourDto updateOpenHourDto)
        {
            var openHour = await _context.OpenHours.FindAsync(updateOpenHourDto.Id);
            if (openHour is null) return false;

            updateOpenHourDto.Adapt(openHour);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var openHour = await _context.OpenHours.FindAsync(id);
            if (openHour is null) return false;

            _context.OpenHours.Remove(openHour);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
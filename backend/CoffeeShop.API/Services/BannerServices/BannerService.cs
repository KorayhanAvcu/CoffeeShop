using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.BannerDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.BannerServices
{
    public class BannerService(AppDbContext _context) : IBannerService
    {
        public async Task<List<ResultBannerDto>> GetAllAsync()
        {
            var banners = await _context.Banners.AsNoTracking().ToListAsync();
            return banners.Adapt<List<ResultBannerDto>>();
        }

        public async Task<ResultBannerDto?> GetByIdAsync(int id)
        {
            var banner = await _context.Banners.FindAsync(id);
            return banner?.Adapt<ResultBannerDto>();
        }

        public async Task<ResultBannerDto> CreateAsync(CreateBannerDto createBannerDto)
        {
            var banner = createBannerDto.Adapt<Banner>();
            _context.Banners.Add(banner);
            await _context.SaveChangesAsync();
            return banner.Adapt<ResultBannerDto>();
        }

        public async Task<bool> UpdateAsync(UpdateBannerDto updateBannerDto)
        {
            var banner = await _context.Banners.FindAsync(updateBannerDto.Id);
            if (banner is null) return false;

            updateBannerDto.Adapt(banner);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var banner = await _context.Banners.FindAsync(id);
            if (banner is null) return false;

            _context.Banners.Remove(banner);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
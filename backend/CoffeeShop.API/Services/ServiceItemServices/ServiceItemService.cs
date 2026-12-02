using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.ServiceItemDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.ServiceItemServices
{
    public class ServiceItemService(AppDbContext _context) : IServiceItemService
    {
        public async Task<List<ResultServiceItemDto>> GetAllAsync()
        {
            var serviceItemList = await _context.ServiceItems.AsNoTracking().ToListAsync();
            return serviceItemList.Adapt<List<ResultServiceItemDto>>();
        }

        public async Task<ResultServiceItemDto?> GetByIdAsync(int id)
        {
            var serviceItem = await _context.ServiceItems.FindAsync(id);
            return serviceItem?.Adapt<ResultServiceItemDto>();
        }

        public async Task<ResultServiceItemDto> CreateAsync(CreateServiceItemDto createServiceItemDto)
        {
            var serviceItem = createServiceItemDto.Adapt<ServiceItem>();
            _context.ServiceItems.Add(serviceItem);
            await _context.SaveChangesAsync();
            return serviceItem.Adapt<ResultServiceItemDto>();
        }

        public async Task<bool> UpdateAsync(UpdateServiceItemDto updateServiceItemDto)
        {
            var serviceItem = await _context.ServiceItems.FindAsync(updateServiceItemDto.Id);
            if (serviceItem is null) return false;

            updateServiceItemDto.Adapt(serviceItem);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var serviceItem = await _context.ServiceItems.FindAsync(id);
            if (serviceItem is null) return false;

            _context.ServiceItems.Remove(serviceItem);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.SubscriberDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.SubscriberServices
{
    public class SubscriberService(AppDbContext _context) : ISubscriberService
    {
        public async Task<List<ResultSubscriberDto>> GetAllAsync()
        {
            var subscribers = await _context.Subscribers.AsNoTracking()
                .OrderByDescending(s => s.CreatedAt)
                .ToListAsync();
            return subscribers.Adapt<List<ResultSubscriberDto>>();
        }

        public async Task CreateAsync(CreateSubscriberDto createSubscriberDto)
        {
            var email = createSubscriberDto.Email.Trim().ToLowerInvariant();

            if (await _context.Subscribers.AnyAsync(s => s.Email == email))
                throw new InvalidOperationException("Bu e-posta zaten kayıtlı.");

            _context.Subscribers.Add(new Subscriber { Email = email, CreatedAt = DateTime.Now });
            await _context.SaveChangesAsync();
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var subscriber = await _context.Subscribers.FindAsync(id);
            if (subscriber is null) return false;

            _context.Subscribers.Remove(subscriber);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}

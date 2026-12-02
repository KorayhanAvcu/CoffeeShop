using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.ContactMessageDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.ContactMessageServices
{
    public class ContactMessageService(AppDbContext _context) : IContactMessageService
    {
        public async Task<List<ResultContactMessageDto>> GetAllAsync()
        {
            var messages = await _context.ContactMessages.AsNoTracking()
                .OrderByDescending(m => m.CreatedAt)
                .ToListAsync();
            return messages.Adapt<List<ResultContactMessageDto>>();
        }

        public async Task<ResultContactMessageDto?> GetByIdAsync(int id)
        {
            var message = await _context.ContactMessages.FindAsync(id);
            return message?.Adapt<ResultContactMessageDto>();
        }

        public async Task CreateAsync(CreateContactMessageDto createContactMessageDto)
        {
            var message = createContactMessageDto.Adapt<ContactMessage>();
            message.IsRead = false;
            message.CreatedAt = DateTime.Now;

            _context.ContactMessages.Add(message);
            await _context.SaveChangesAsync();
        }

        public async Task<bool> UpdateAsync(UpdateContactMessageDto updateContactMessageDto)
        {
            var message = await _context.ContactMessages.FindAsync(updateContactMessageDto.Id);
            if (message is null) return false;

            message.IsRead = updateContactMessageDto.IsRead;
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var message = await _context.ContactMessages.FindAsync(id);
            if (message is null) return false;

            _context.ContactMessages.Remove(message);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}

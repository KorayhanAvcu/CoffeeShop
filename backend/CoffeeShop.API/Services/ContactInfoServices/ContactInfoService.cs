using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.ContactInfoDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.ContactInfoServices
{
    public class ContactInfoService(AppDbContext _context) : IContactInfoService
    {
        public async Task<List<ResultContactInfoDto>> GetAllAsync()
        {
            var contactInfoList = await _context.ContactInfos.AsNoTracking().ToListAsync();
            return contactInfoList.Adapt<List<ResultContactInfoDto>>();
        }

        public async Task<ResultContactInfoDto?> GetByIdAsync(int id)
        {
            var contactInfo = await _context.ContactInfos.FindAsync(id);
            return contactInfo?.Adapt<ResultContactInfoDto>();
        }

        public async Task<ResultContactInfoDto> CreateAsync(CreateContactInfoDto createContactInfoDto)
        {
            var contactInfo = createContactInfoDto.Adapt<ContactInfo>();
            _context.ContactInfos.Add(contactInfo);
            await _context.SaveChangesAsync();
            return contactInfo.Adapt<ResultContactInfoDto>();
        }

        public async Task<bool> UpdateAsync(UpdateContactInfoDto updateContactInfoDto)
        {
            var contactInfo = await _context.ContactInfos.FindAsync(updateContactInfoDto.Id);
            if (contactInfo is null) return false;

            updateContactInfoDto.Adapt(contactInfo);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var contactInfo = await _context.ContactInfos.FindAsync(id);
            if (contactInfo is null) return false;

            _context.ContactInfos.Remove(contactInfo);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
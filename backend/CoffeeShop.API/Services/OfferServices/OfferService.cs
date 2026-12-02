using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.OfferDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.OfferServices
{
    public class OfferService(AppDbContext _context) : IOfferService
    {
        public async Task<List<ResultOfferDto>> GetAllAsync()
        {
            var offerList = await _context.Offers.AsNoTracking().ToListAsync();
            return offerList.Adapt<List<ResultOfferDto>>();
        }

        public async Task<ResultOfferDto?> GetByIdAsync(int id)
        {
            var offer = await _context.Offers.FindAsync(id);
            return offer?.Adapt<ResultOfferDto>();
        }

        public async Task<ResultOfferDto> CreateAsync(CreateOfferDto createOfferDto)
        {
            var offer = createOfferDto.Adapt<Offer>();
            _context.Offers.Add(offer);
            await _context.SaveChangesAsync();
            return offer.Adapt<ResultOfferDto>();
        }

        public async Task<bool> UpdateAsync(UpdateOfferDto updateOfferDto)
        {
            var offer = await _context.Offers.FindAsync(updateOfferDto.Id);
            if (offer is null) return false;

            updateOfferDto.Adapt(offer);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var offer = await _context.Offers.FindAsync(id);
            if (offer is null) return false;

            _context.Offers.Remove(offer);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
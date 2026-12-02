using CoffeeShop.API.DTOs.OfferDtos;

namespace CoffeeShop.API.Services.OfferServices
{
    public interface IOfferService
    {
        Task<List<ResultOfferDto>> GetAllAsync();
        Task<ResultOfferDto?> GetByIdAsync(int id);
        Task<ResultOfferDto> CreateAsync(CreateOfferDto createOfferDto);
        Task<bool> UpdateAsync(UpdateOfferDto updateOfferDto);
        Task<bool> DeleteAsync(int id);
    }
}

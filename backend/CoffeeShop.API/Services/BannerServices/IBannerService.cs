using CoffeeShop.API.DTOs.BannerDtos;

namespace CoffeeShop.API.Services.BannerServices
{
    public interface IBannerService
    {
        Task<List<ResultBannerDto>> GetAllAsync();
        Task<ResultBannerDto?> GetByIdAsync(int id);
        Task<ResultBannerDto> CreateAsync(CreateBannerDto createBannerDto);
        Task<bool> UpdateAsync(UpdateBannerDto updateBannerDto);
        Task<bool> DeleteAsync(int id);
    }
}

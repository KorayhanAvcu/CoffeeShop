using CoffeeShop.API.DTOs.AboutDtos;

namespace CoffeeShop.API.Services.AboutServices
{
    public interface IAboutService
    {
        Task<List<ResultAboutDto>> GetAllAsync();
        Task<ResultAboutDto?> GetByIdAsync(int id);
        Task<ResultAboutDto> CreateAsync(CreateAboutDto createAboutDto);
        Task<bool> UpdateAsync(UpdateAboutDto updateAboutDto);
        Task<bool> DeleteAsync(int id);
    }
}

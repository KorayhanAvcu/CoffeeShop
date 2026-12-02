using CoffeeShop.API.DTOs.OpenHourDtos;

namespace CoffeeShop.API.Services.OpenHourServices
{
    public interface IOpenHourService
    {
        Task<List<ResultOpenHourDto>> GetAllAsync();
        Task<ResultOpenHourDto?> GetByIdAsync(int id);
        Task<ResultOpenHourDto> CreateAsync(CreateOpenHourDto createOpenHourDto);
        Task<bool> UpdateAsync(UpdateOpenHourDto updateOpenHourDto);
        Task<bool> DeleteAsync(int id);
    }
}

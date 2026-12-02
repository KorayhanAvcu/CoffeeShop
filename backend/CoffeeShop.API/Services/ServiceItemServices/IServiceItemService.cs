using CoffeeShop.API.DTOs.ServiceItemDtos;

namespace CoffeeShop.API.Services.ServiceItemServices
{
    public interface IServiceItemService
    {
        Task<List<ResultServiceItemDto>> GetAllAsync();
        Task<ResultServiceItemDto?> GetByIdAsync(int id);
        Task<ResultServiceItemDto> CreateAsync(CreateServiceItemDto createServiceItemDto);
        Task<bool> UpdateAsync(UpdateServiceItemDto updateServiceItemDto);
        Task<bool> DeleteAsync(int id);
    }
}

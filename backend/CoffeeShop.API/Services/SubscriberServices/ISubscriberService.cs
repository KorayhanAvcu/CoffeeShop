using CoffeeShop.API.DTOs.SubscriberDtos;

namespace CoffeeShop.API.Services.SubscriberServices
{
    public interface ISubscriberService
    {
        Task<List<ResultSubscriberDto>> GetAllAsync();
        Task CreateAsync(CreateSubscriberDto createSubscriberDto);
        Task<bool> DeleteAsync(int id);
    }
}

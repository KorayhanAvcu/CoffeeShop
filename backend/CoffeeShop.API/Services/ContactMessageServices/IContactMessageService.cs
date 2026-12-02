using CoffeeShop.API.DTOs.ContactMessageDtos;

namespace CoffeeShop.API.Services.ContactMessageServices
{
    public interface IContactMessageService
    {
        Task<List<ResultContactMessageDto>> GetAllAsync();
        Task<ResultContactMessageDto?> GetByIdAsync(int id);
        Task CreateAsync(CreateContactMessageDto createContactMessageDto);
        Task<bool> UpdateAsync(UpdateContactMessageDto updateContactMessageDto);
        Task<bool> DeleteAsync(int id);
    }
}

using CoffeeShop.API.DTOs.ContactInfoDtos;

namespace CoffeeShop.API.Services.ContactInfoServices
{
    public interface IContactInfoService
    {
        Task<List<ResultContactInfoDto>> GetAllAsync();
        Task<ResultContactInfoDto?> GetByIdAsync(int id);
        Task<ResultContactInfoDto> CreateAsync(CreateContactInfoDto createContactInfoDto);
        Task<bool> UpdateAsync(UpdateContactInfoDto updateContactInfoDto);
        Task<bool> DeleteAsync(int id);
    }
}

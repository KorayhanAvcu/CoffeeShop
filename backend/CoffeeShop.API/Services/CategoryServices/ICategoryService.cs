using CoffeeShop.API.DTOs.CategoryDtos;

namespace CoffeeShop.API.Services.CategoryServices
{
    public interface ICategoryService
    {
        Task<List<ResultCategoryDto>> GetAllAsync();
        Task<ResultCategoryDto?> GetByIdAsync(int id);
        Task<ResultCategoryDto> CreateAsync(CreateCategoryDto createCategoryDto);
        Task<bool> UpdateAsync(UpdateCategoryDto updateCategoryDto);
        Task<bool> DeleteAsync(int id);
    }
}

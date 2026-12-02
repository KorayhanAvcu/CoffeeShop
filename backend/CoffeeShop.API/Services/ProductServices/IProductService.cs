using CoffeeShop.API.DTOs.ProductDtos;

namespace CoffeeShop.API.Services.ProductServices
{
    public interface IProductService
    {
        Task<List<ResultProductDto>> GetAllAsync(int? categoryId);
        Task<ResultProductDto?> GetByIdAsync(int id);
        Task<ResultProductDto> CreateAsync(CreateProductDto createProductDto);
        Task<bool> UpdateAsync(UpdateProductDto updateProductDto);
        Task<bool> DeleteAsync(int id);
    }
}

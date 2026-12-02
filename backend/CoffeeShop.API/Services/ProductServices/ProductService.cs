using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.ProductDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.ProductServices
{
    public class ProductService(AppDbContext _context) : IProductService
    {
        private async Task EnsureCategoryExistsAsync(int categoryId)
        {
            if (!await _context.Categories.AnyAsync(c => c.Id == categoryId))
                throw new InvalidOperationException("Seçilen kategori bulunamadı.");
        }
        public async Task<ResultProductDto> CreateAsync(CreateProductDto createProductDto)
        {
            await EnsureCategoryExistsAsync(createProductDto.CategoryId);

            var product = createProductDto.Adapt<Product>();
            _context.Products.Add(product);
            await _context.SaveChangesAsync();
            return (await GetByIdAsync(product.Id))!;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product is null) return false;

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<ResultProductDto>> GetAllAsync(int? categoryId)
        {
            var query = _context.Products.AsNoTracking();

            if (categoryId is not null)
                query = query.Where(p => p.CategoryId == categoryId);

            return await query.ProjectToType<ResultProductDto>().ToListAsync();
        }

        public async Task<ResultProductDto?> GetByIdAsync(int id)
        {
            return await _context.Products.AsNoTracking()
               .Where(p => p.Id == id)
               .ProjectToType<ResultProductDto>()
               .FirstOrDefaultAsync();
        }

        public async Task<bool> UpdateAsync(UpdateProductDto updateProductDto)
        {
            var product = await _context.Products.FindAsync(updateProductDto.Id);
            if (product is null) return false;

            await EnsureCategoryExistsAsync(updateProductDto.CategoryId);

            updateProductDto.Adapt(product);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}

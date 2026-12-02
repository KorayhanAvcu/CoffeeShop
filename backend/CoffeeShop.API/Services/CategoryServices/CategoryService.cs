using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.CategoryDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.CategoryServices
{
    public class CategoryService(AppDbContext _context) : ICategoryService
    {
        public async Task<ResultCategoryDto> CreateAsync(CreateCategoryDto createCategoryDto)
        {
            var category = createCategoryDto.Adapt<Category>();
            _context.Categories.Add(category);
            await _context.SaveChangesAsync();
            return category.Adapt<ResultCategoryDto>();
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var category = await _context.Categories.FindAsync(id);
            if(category is null) return false;

            if (await _context.Products.AnyAsync(p => p.CategoryId == id))
                throw new InvalidOperationException("Bu kategoriye ait ürünler var, önce onları silin.");

            _context.Categories.Remove(category);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<ResultCategoryDto>> GetAllAsync()
        {
            var categories = await _context.Categories.AsNoTracking().ToListAsync();

            return categories.Adapt<List<ResultCategoryDto>>();
        }

        public async Task<ResultCategoryDto?> GetByIdAsync(int id)
        {
            var category = await _context.Categories.FindAsync(id);
            return category?.Adapt<ResultCategoryDto>();
        }

        public async Task<bool> UpdateAsync(UpdateCategoryDto updateCategoryDto)
        {
            var category = await _context.Categories.FindAsync(updateCategoryDto.Id);
            if(category is null) return false;

            updateCategoryDto.Adapt(category);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}

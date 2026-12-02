using CoffeeShop.API.DTOs.TestimonialDtos;

namespace CoffeeShop.API.Services.TestimonialServices
{
    public interface ITestimonialService
    {
        Task<List<ResultTestimonialDto>> GetAllAsync();
        Task<ResultTestimonialDto?> GetByIdAsync(int id);
        Task<ResultTestimonialDto> CreateAsync(CreateTestimonialDto createTestimonialDto);
        Task<bool> UpdateAsync(UpdateTestimonialDto updateTestimonialDto);
        Task<bool> DeleteAsync(int id);
    }
}

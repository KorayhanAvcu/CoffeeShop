using CoffeeShop.API.DTOs.ReservationDtos;

namespace CoffeeShop.API.Services.ReservationServices
{
    public interface IReservationService
    {
        Task<List<ResultReservationDto>> GetAllAsync();
        Task<ResultReservationDto?> GetByIdAsync(int id);
        Task CreateAsync(CreateReservationDto createReservationDto);
        Task<bool> UpdateAsync(UpdateReservationDto updateReservationDto);
        Task<bool> DeleteAsync(int id);
    }
}

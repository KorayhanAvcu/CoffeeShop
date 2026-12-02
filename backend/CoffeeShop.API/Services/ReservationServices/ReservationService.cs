using CoffeeShop.API.Context;
using CoffeeShop.API.DTOs.ReservationDtos;
using CoffeeShop.API.Entities;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Services.ReservationServices
{
    public class ReservationService(AppDbContext _context) : IReservationService
    {
        public async Task<List<ResultReservationDto>> GetAllAsync()
        {
            var reservations = await _context.Reservations.AsNoTracking()
                .OrderByDescending(r => r.CreatedAt)   // en yeni üstte
                .ToListAsync();
            return reservations.Adapt<List<ResultReservationDto>>();
        }

        public async Task<ResultReservationDto?> GetByIdAsync(int id)
        {
            var reservation = await _context.Reservations.FindAsync(id);
            return reservation?.Adapt<ResultReservationDto>();
        }

        public async Task CreateAsync(CreateReservationDto createReservationDto)
        {
            var requested = createReservationDto.Date!.Value.ToDateTime(createReservationDto.Time!.Value);
            if (requested < DateTime.Now)
                throw new InvalidOperationException("Geçmiş bir tarih için rezervasyon yapılamaz.");

            var reservation = createReservationDto.Adapt<Reservation>();
            // Bu iki alanı ziyaretçi değil sunucu belirler
            reservation.Status = ReservationStatus.Pending;
            reservation.CreatedAt = DateTime.Now;

            _context.Reservations.Add(reservation);
            await _context.SaveChangesAsync();
        }

        public async Task<bool> UpdateAsync(UpdateReservationDto updateReservationDto)
        {
            var reservation = await _context.Reservations.FindAsync(updateReservationDto.Id);
            if (reservation is null) return false;

            updateReservationDto.Adapt(reservation);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var reservation = await _context.Reservations.FindAsync(id);
            if (reservation is null) return false;

            _context.Reservations.Remove(reservation);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}

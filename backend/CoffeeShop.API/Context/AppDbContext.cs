using CoffeeShop.API.Entities;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace CoffeeShop.API.Context;

public class AppDbContext(DbContextOptions<AppDbContext> options)
    : IdentityDbContext<AppUser, AppRole, int>(options)
{
    public DbSet<Category> Categories { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<Banner> Banners { get; set; }
    public DbSet<Testimonial> Testimonials { get; set; }
    public DbSet<ServiceItem> ServiceItems { get; set; }
    public DbSet<About> Abouts { get; set; }
    public DbSet<Subscriber> Subscribers { get; set; }
    public DbSet<ContactMessage> ContactMessages { get; set; }
    public DbSet<Reservation> Reservations { get; set; }
    public DbSet<Offer> Offers { get; set; }
    public DbSet<OpenHour> OpenHours { get; set; }
    public DbSet<ContactInfo> ContactInfos { get; set; }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);   // Identity tabloları için şart

        builder.Entity<Product>()
            .HasOne(p => p.Category)
            .WithMany()
            .HasForeignKey(p => p.CategoryId)
            .OnDelete(DeleteBehavior.Restrict);   // ürünü olan kategori silinemesin
    }
}

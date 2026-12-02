using CoffeeShop.API.Entities;
using Microsoft.AspNetCore.Identity;

namespace CoffeeShop.API.Services
{
    // Uygulama açılırken Admin rolü ve ilk admin kullanıcısı yoksa oluşturur
    public static class IdentitySeeder
    {
        private const string AdminRole = "Admin";
        private const string AdminUserName = "admin";

        public static async Task SeedAsync(IServiceProvider services, IConfiguration configuration)
        {
            var roleManager = services.GetRequiredService<RoleManager<AppRole>>();
            var userManager = services.GetRequiredService<UserManager<AppUser>>();

            // 1. Rol yoksa oluştur
            if (!await roleManager.RoleExistsAsync(AdminRole))
            {
                EnsureSucceeded(await roleManager.CreateAsync(new AppRole { Name = AdminRole }));
            }

            // 2. Admin kullanıcısı yoksa oluştur
            var admin = await userManager.FindByNameAsync(AdminUserName);
            if (admin is null)
            {
                var password = configuration["AdminUser:Password"]
                    ?? throw new InvalidOperationException("AdminUser:Password tanımlı değil (user-secrets).");

                admin = new AppUser
                {
                    FirstName = "Site",
                    LastName = "Admin",
                    UserName = AdminUserName,
                    Email = "admin@coffee.com"
                };

                EnsureSucceeded(await userManager.CreateAsync(admin, password));
            }

            // 3. Rolü yoksa ata
            if (!await userManager.IsInRoleAsync(admin, AdminRole))
            {
                EnsureSucceeded(await userManager.AddToRoleAsync(admin, AdminRole));
            }
        }

        private static void EnsureSucceeded(IdentityResult result)
        {
            if (!result.Succeeded)
            {
                throw new InvalidOperationException(
                    string.Join(", ", result.Errors.Select(e => e.Description)));
            }
        }
    }
}

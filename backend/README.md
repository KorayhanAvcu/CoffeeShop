# CoffeeShop API

Koppee kafe sitesinin arka yüzü. **ASP.NET Core (.NET 8) Web API**, Entity Framework Core (SQL Server), ASP.NET Identity ve JWT.

Ön yüz aynı reponun `frontend/` klasöründedir (Angular). Tüm projenin kurulumu için [ana README](../README.md).

## Uç noktalar

Hepsi `https://localhost:7000/api/` altındadır. Swagger: `https://localhost:7000/swagger`.

| Kaynak | Okuma (GET) | Yazma |
|---|---|---|
| `categories`, `products` | herkese açık | yalnızca Admin |
| `banners`, `abouts`, `serviceitems`, `testimonials`, `offers`, `openhours`, `contactinfos` | herkese açık | yalnızca Admin |
| `reservations` | yalnızca Admin | **POST herkese açık** (ziyaretçi formu), PUT/DELETE Admin |
| `contactmessages` | yalnızca Admin | **POST herkese açık**, PUT (`{id, isRead}`) ve DELETE Admin |
| `subscribers` | yalnızca Admin | **POST herkese açık** (aynı e-posta 400 döner), DELETE Admin |
| `users` | n/a | `POST users/login` (token alır), `POST users/register` |

Notlar:

- Ziyaretçi formlarının `POST` uçları `201` ile **düz metin** döner (ör. "Rezervasyonunuz alındı."), JSON değil.
- Teklif `placement` değeri `Home` ya da `Reservation`; rezervasyon durumu `Bekliyor`, `Onaylandı` ya da `İptal` olabilir.
- Saat alanları (`TimeOnly`) `HH:mm` biçiminde gider gelir (`Converters/TimeOnlyJsonConverter.cs`).
- Token süresi 60 dakikadır (`JwtOptions:ExpireInMinutes`).
- CORS yalnızca `http://localhost:4200` için açıktır.

## Çalıştırma

Gereksinimler: **.NET 8 SDK**, SQL Server (LocalDB ya da Express).

1. **Bağlantı adresi:** `CoffeeShop.API/appsettings.json` içindeki `ConnectionStrings:CoffeeShopConnection` değerini gerekirse kendi SQL Server'ına göre düzenle (varsayılan: `localhost\SQLEXPRESS`).
2. **Gizli ayarlar** kaynak koda yazılmaz, `user-secrets` ile verilir. İki anahtar gerekir:
   ```powershell
   cd CoffeeShop.API
   dotnet user-secrets set "JwtOptions:Key" "<en az 32 karakterlik rastgele bir metin>"
   dotnet user-secrets set "AdminUser:Password" "<admin şifresi>"
   ```
   Uygulama açılırken `admin` kullanıcısı bu şifreyle oluşturulur (`IdentitySeeder`).
3. **Veritabanını oluştur** (uygulama bunu kendiliğinden yapmaz):
   ```powershell
   dotnet ef database update
   ```
   Komut bulunamazsa önce `dotnet tool install --global dotnet-ef`.
4. **Çalıştır:** Visual Studio'da `https` profiliyle (`F5`) ya da:
   ```powershell
   dotnet run --launch-profile https
   ```

## Klasör yapısı

```
CoffeeShop.API/
├── Controllers/     her kaynak için bir controller
├── Services/        iş mantığı (arayüz + sınıf, kaynak başına klasör)
├── DTOs/            Create / Update / Result modelleri
├── Entities/        veritabanı varlıkları
├── Context/         AppDbContext
├── Converters/      TimeOnly JSON dönüştürücüsü
├── Options/         JwtOptions
└── Migrations/      EF Core migration'ları
```

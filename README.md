# Koppee: Kafe Web Sitesi ve Yönetim Paneli

Bir kafe için hazırlanmış tam yığın (full-stack) proje. Ziyaretçiler menüyü görür, rezervasyon yapar, mesaj gönderir ve bültene kaydolur. Yönetici giriş yaparak sitedeki bütün içeriği ve gelen rezervasyon, mesaj ve abonelikleri yönetir.

| Klasör | Ne | Teknoloji |
|---|---|---|
| [`frontend/`](frontend) | Web sitesi ve admin paneli | Angular 22, Bootstrap 5, Koppee teması |
| [`backend/`](backend) | REST API | ASP.NET Core (.NET 8), EF Core, SQL Server, Identity, JWT |

Her klasörün kendi README'si daha ayrıntılıdır: [frontend/README.md](frontend/README.md), [backend/README.md](backend/README.md).

> Tema: [HTML Codex](https://htmlcodex.com) "Koppee" şablonu (CC BY 4.0). Lisans gereği sayfa altındaki tasarım kredisi korunmuştur.

## Ekran görüntüleri

| Ana sayfa | Menü |
|---|---|
| ![Ana sayfa](frontend/docs/screenshots/01-ana-sayfa.jpg) | ![Menü](frontend/docs/screenshots/02-menu.jpg) |

| Admin: özet | Admin: ürünler |
|---|---|
| ![Admin özet](frontend/docs/screenshots/07-admin-ozet.jpg) | ![Admin ürünler](frontend/docs/screenshots/08-admin-urunler.jpg) |

Tüm ekran görüntüleri: [frontend/docs/screenshots](frontend/docs/screenshots).

## Özellikler

- **Ziyaretçi:** carousel, hakkımızda, hizmetler, teklif, kategoriye göre menü, rezervasyon, yorumlar, iletişim formu, bülten kaydı. Tüm içerik API'den gelir.
- **Admin paneli:** kategori, ürün, banner, hakkımızda, hizmet, yorum, teklif, çalışma saati ve iletişim bilgisi için ekleme, güncelleme, silme. Rezervasyonlarda durum güncelleme, mesajlarda okundu işaretleme, abonelerde listeleme ve silme.
- **Güvenlik:** JWT ile giriş (60 dk). Ön yüzde `authGuard` ve `authInterceptor`, asıl yetkilendirme API'de (`[Authorize(Roles = "Admin")]`). Ziyaretçi formlarının `POST` uçları dışında yazma işlemleri token'sız `401` döner.

## Kurulum

**Gereksinimler:** Node.js, **.NET 8 SDK**, SQL Server (LocalDB ya da Express). Angular CLI projeyle gelir, ayrıca kurmak gerekmez.

### 1. Backend

1. `backend/CoffeeShop.API/appsettings.json` içindeki `ConnectionStrings:CoffeeShopConnection` değerini **kendi SQL Server'ına göre düzenle** (şu an geliştiricinin makinesine ayarlı).
2. Gizli ayarları `user-secrets` ile ver (kaynak koda yazılmaz). İkisi de gereklidir:
   ```powershell
   cd backend/CoffeeShop.API
   dotnet user-secrets set "JwtOptions:Key" "<en az 32 karakterlik rastgele metin>"
   dotnet user-secrets set "AdminUser:Password" "<admin şifresi>"
   ```
3. Veritabanını oluştur (uygulama kendiliğinden oluşturmaz):
   ```powershell
   dotnet ef database update
   ```
   Komut bulunamazsa önce `dotnet tool install --global dotnet-ef`.
4. Çalıştır:
   ```powershell
   dotnet run --launch-profile https
   ```
   API `https://localhost:7000` adresinde açılır, Swagger: `https://localhost:7000/swagger`. Visual Studio'da `backend/CoffeeShop.sln` dosyasını `https` profiliyle de çalıştırabilirsin.

### 2. Frontend

```powershell
cd frontend
npm install
npm start
```

Site `http://localhost:4200` adresinde açılır. Admin paneli için `http://localhost:4200/login` adresinden `admin` kullanıcısı ve 1. adımda belirlediğin şifreyle giriş yap.

> API adresi (`https://localhost:7000`) frontend servislerinde, izinli köken (`http://localhost:4200`) backend CORS ayarında sabittir. Portları değiştirirsen ikisini de güncelle.

### İlk veriler

Veritabanı boş başlar. Admin panelinden önce kategori ve ürünleri, sonra banner, hakkımızda, hizmet, teklif, çalışma saati, iletişim bilgisi ve yorumları ekle. Ana sayfa bölümleri, ilgili veri girilene kadar boş görünür.

## Klasör yapısı

```
CoffeeShop/
├── frontend/     Angular uygulaması (src/, docs/screenshots/, YOL-HARITASI.md)
└── backend/      ASP.NET Core API (CoffeeShop.API/, CoffeeShop.sln)
```

## Bilinen notlar

- Formlar `ngModel` (Template-driven) ile yazıldı. Reactive Forms mu isteniyor, hocaya sorulacak (`frontend/YOL-HARITASI.md` madde 3.8).
- Tarih ve saat alanları tarayıcının kendi `type="date"` / `type="time"` alanlarıdır. Temadaki "Pages" açılır menüsü düz bağlantılara çevrildi, Google haritası kaldırıldı.
- Ziyaretçi formlarının `POST` uçları `201` ile düz metin döner, ön yüz `responseType: 'text'` ile okur.

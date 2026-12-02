# Koppee: Kafe Web Sitesi ve Yönetim Paneli (Angular)

Bir kafe için hazırlanmış, **Angular** ile yazılmış web sitesi ve admin paneli. Ziyaretçiler menüyü görür, rezervasyon yapar, mesaj gönderir ve bültene kaydolur. Yönetici ise giriş yaparak sitedeki bütün içeriği (menü, banner, hizmetler, yorumlar, teklifler, iletişim bilgileri) ve gelen rezervasyon/mesajları yönetir.

Arka yüz aynı reponun `backend/` klasöründedir: **CoffeeShop API** (ASP.NET Core, Identity ve JWT). Bu klasör yalnızca Angular tarafını içerir. Tüm projenin kurulumu için [ana README](../README.md).

> Tema: [HTML Codex](https://htmlcodex.com) "Koppee" şablonu (CC BY 4.0). Lisans gereği alttaki tasarım kredisi korunmuştur.

## Ekran görüntüleri

Projedeki bütün sayfalar. Görüntüler `docs/screenshots/` klasöründedir.

### Herkese açık site

| **Ana sayfa** (`/`) | **Hakkımızda** (`/about`) |
|---|---|
| ![Ana sayfa](docs/screenshots/01-ana-sayfa.jpg) | ![Hakkımızda](docs/screenshots/02-hakkimizda.jpg) |

| **Hizmetler** (`/services`) | **Menü** (`/menu`) |
|---|---|
| ![Hizmetler](docs/screenshots/03-hizmetler.jpg) | ![Menü](docs/screenshots/04-menu.jpg) |

| **Rezervasyon** (`/reservation`) | **Yorumlar** (`/testimonial`) |
|---|---|
| ![Rezervasyon](docs/screenshots/05-rezervasyon.jpg) | ![Yorumlar](docs/screenshots/06-yorumlar.jpg) |

| **İletişim** (`/contact`) | **Giriş** (`/login`) |
|---|---|
| ![İletişim](docs/screenshots/07-iletisim.jpg) | ![Giriş](docs/screenshots/08-giris.jpg) |

| **Mobil menü** (390 px genişlik) |   |
|---|---|
| ![Mobil menü](docs/screenshots/09-mobil-menu.jpg) |   |

### Admin paneli

Giriş yapmadan `/admin` altındaki hiçbir sayfa açılmaz. Güncelleme sayfaları listedeki "Güncelle" butonuyla açılır.

| **Özet** (`/admin`) | **Kategoriler** (`/admin/categories`) |
|---|---|
| ![Özet](docs/screenshots/10-admin-ozet.jpg) | ![Kategoriler](docs/screenshots/11-admin-kategoriler.jpg) |

| **Ürünler** (`/admin/products`) | **Ürün ekle** (`/admin/products/create`) |
|---|---|
| ![Ürünler](docs/screenshots/12-admin-urunler.jpg) | ![Ürün ekle](docs/screenshots/13-admin-urun-ekle.jpg) |

| **Ürün güncelle** (`/admin/products/update`) | **Bannerlar** (`/admin/banners`) |
|---|---|
| ![Ürün güncelle](docs/screenshots/14-admin-urun-guncelle.jpg) | ![Bannerlar](docs/screenshots/15-admin-bannerlar.jpg) |

| **Hakkımızda** (`/admin/abouts`) | **Hizmetler** (`/admin/service-items`) |
|---|---|
| ![Hakkımızda](docs/screenshots/16-admin-hakkimizda.jpg) | ![Hizmetler](docs/screenshots/17-admin-hizmetler.jpg) |

| **Yorumlar** (`/admin/testimonials`) | **Teklifler** (`/admin/offers`) |
|---|---|
| ![Yorumlar](docs/screenshots/18-admin-yorumlar.jpg) | ![Teklifler](docs/screenshots/19-admin-teklifler.jpg) |

| **Çalışma saatleri** (`/admin/open-hours`) | **İletişim bilgisi** (`/admin/contact-infos`) |
|---|---|
| ![Çalışma saatleri](docs/screenshots/20-admin-calisma-saatleri.jpg) | ![İletişim bilgisi](docs/screenshots/21-admin-iletisim-bilgisi.jpg) |

| **Rezervasyonlar** (`/admin/reservations`) | **Rezervasyon güncelle** (`/admin/reservations/update`) |
|---|---|
| ![Rezervasyonlar](docs/screenshots/22-admin-rezervasyonlar.jpg) | ![Rezervasyon güncelle](docs/screenshots/23-admin-rezervasyon-guncelle.jpg) |

| **Mesajlar** (`/admin/contact-messages`) | **Bülten aboneleri** (`/admin/subscribers`) |
|---|---|
| ![Mesajlar](docs/screenshots/24-admin-mesajlar.jpg) | ![Bülten aboneleri](docs/screenshots/25-admin-aboneler.jpg) |

## Özellikler

**Ziyaretçi tarafı** (giriş gerekmez)

- Ana sayfa: carousel (Banner), Hakkımızda, Hizmetler, Teklif, Menü, Rezervasyon, Yorumlar. Hepsi API'den gelir.
- Menü: ürünler kategorilere göre gruplanır.
- Rezervasyon, iletişim ve bülten formları API'ye gönderilir. Başarı/hata mesajı gösterilir (ör. aynı e-posta ikinci kez kaydolamaz).
- Footer: adres, telefon, sosyal medya bağlantıları ve çalışma saatleri API'den gelir.
- Mobil uyumlu menü.

**Admin paneli** (giriş gerekir)

| Bölüm | İşlemler |
|---|---|
| Kategoriler, Ürünler | listele, ekle, güncelle, sil |
| Bannerlar, Hakkımızda, Hizmetler, Yorumlar | listele, ekle, güncelle, sil |
| Teklifler | listele, ekle, güncelle, sil (yer: Ana sayfa / Rezervasyon) |
| Çalışma saatleri, İletişim bilgisi | listele, ekle, güncelle, sil |
| Rezervasyonlar | listele, durum güncelle (Bekliyor / Onaylandı / İptal), sil |
| Mesajlar | listele, okundu işaretle, sil |
| Bülten aboneleri | listele, sil |

**Güvenlik**

- JWT ile giriş. Token süresi 60 dakikadır. Süresi dolan ya da bozuk token geçersiz sayılır.
- `authGuard`: girişsiz kullanıcı `/admin` altındaki hiçbir sayfaya giremez, `/login`'e yönlenir.
- `authInterceptor`: her isteğe token ekler, API `401` dönerse oturumu kapatıp giriş sayfasına yönlendirir.
- Asıl güvenlik backend'dedir: token'sız `POST/PUT/DELETE` istekleri `401` döner.

## Teknolojiler

- Angular 22 (standalone component, `signal`, `computed`, yeni kontrol akışı `@if` / `@for` / `@switch`)
- Router: `withComponentInputBinding`, router `state` ile veri taşıma
- `HttpClient` + fonksiyonel interceptor
- Bootstrap 5 + Koppee teması, owl.carousel (yorumlar)
- Backend: ASP.NET Core Web API, Identity, JWT ([`backend/`](../backend))

## Çalıştırma

**Gereksinimler:** Node.js, **.NET 8 SDK**, SQL Server (LocalDB ya da Express). Angular CLI projeyle birlikte gelir (`npm start` yerel CLI'yi kullanır), genel kurulum gerekmez.

1. **Backend'i başlat** (`backend/` klasörü):
   - Visual Studio'da `CoffeeShop.sln` dosyasını aç, `https` profiliyle çalıştır (`F5`).
   - API `https://localhost:7000` adresinde açılır, Swagger: `https://localhost:7000/swagger`.
   - Bağlantı adresi `CoffeeShop.API/appsettings.json` içindeki `ConnectionStrings:CoffeeShopConnection` anahtarında tanımlıdır, gerekirse kendi SQL Server'ına göre düzenle (varsayılan: `localhost\SQLEXPRESS`).
   - Veritabanı uygulama açılırken **kendiliğinden oluşmaz**, migration'ları uygulamak gerekir (`backend/CoffeeShop.API` klasöründe):
     ```powershell
     dotnet ef database update
     ```
     Komut bulunamazsa önce `dotnet tool install --global dotnet-ef` çalıştır.
   - Gizli ayarlar kaynak koda yazılmaz, `user-secrets` ile verilir. İkisi de gereklidir: JWT anahtarı (`JwtOptions:Key`) ve admin şifresi (`AdminUser:Password`):
     ```powershell
     dotnet user-secrets set "JwtOptions:Key" "<en az 32 karakterlik rastgele metin>" --project ../backend/CoffeeShop.API
     dotnet user-secrets set "AdminUser:Password" "<kendi-şifren>" --project ../backend/CoffeeShop.API
     ```
   - Ayrıntılar backend repodaki README'de: [backend/README.md](../backend/README.md).
2. **Angular'ı başlat** (`frontend/` klasöründe):
   ```powershell
   npm install
   npm start
   ```
   Site `http://localhost:4200` adresinde açılır.
3. Admin paneli için `http://localhost:4200/login` adresinden `admin` kullanıcısı ve belirlediğin şifreyle giriş yap.

API adresi servis dosyalarında (`src/services/*-service.ts`, `baseUrl`) `https://localhost:7000` olarak yazılıdır. CORS yalnızca `http://localhost:4200` için açıktır.

Derleme: `npm run build` (çıktı `dist/` klasörüne gider).

## Klasör yapısı

```
src/
├── app/                    rotalar (app.routes.ts) ve uygulama ayarı
├── layouts/
│   ├── ui-layout/          herkese açık site kabuğu (navbar + sayfa + footer)
│   └── admin-layout/       admin kabuğu (yan menü)
├── ui-components/          herkese açık bölümler (carousel, about, services, offer,
│                           menu, reservation, testimonial, contact, navbar, footer,
│                           login, page, home)
├── admin-components/       admin sayfaları (her modül: list / create / update)
├── services/               her varlık için ayrı servis (HttpClient)
├── models/                 TypeScript arayüzleri (API'nin DTO'ları)
├── guards/                 authGuard
├── interceptors/           authInterceptor
└── templates/              Koppee tema dosyaları (css, görseller, eklentiler)
```

`ui-components/page`, başlık bandını ve route verisine (`data`) göre seçilen bölümü gösteren tek bir sayfa kabuğudur (`/about`, `/services`, `/menu`, `/reservation`, `/testimonial`, `/contact`).

## Yol haritası

Adım adım ilerleme listesi için `YOL-HARITASI.md` dosyasına bakın.

## Öğrenme rehberi

Projedeki Angular mantığını (admin ve kullanıcı tarafı) gerçek kodla anlatan rehber: [ANGULAR-OGRENME-REHBERI.md](ANGULAR-OGRENME-REHBERI.md).

# Koppee: Kafe Web Sitesi ve Yönetim Paneli (Angular)

Bir kafe için hazırlanmış, **Angular** ile yazılmış web sitesi ve admin paneli. Ziyaretçiler menüyü görür, rezervasyon yapar, mesaj gönderir ve bültene kaydolur. Yönetici ise giriş yaparak sitedeki bütün içeriği (menü, banner, hizmetler, yorumlar, teklifler, iletişim bilgileri) ve gelen rezervasyon/mesajları yönetir.

Arka yüz aynı reponun `backend/` klasöründedir: **CoffeeShop API** (ASP.NET Core, Identity ve JWT). Bu klasör yalnızca Angular tarafını içerir. Tüm projenin kurulumu için [ana README](../README.md).

> Tema: [HTML Codex](https://htmlcodex.com) "Koppee" şablonu (CC BY 4.0). Lisans gereği alttaki tasarım kredisi korunmuştur.

## Ekran görüntüleri

### Herkese açık site

| Ana sayfa | Menü |
|---|---|
| ![Ana sayfa](docs/screenshots/01-ana-sayfa.jpg) | ![Menü](docs/screenshots/02-menu.jpg) |

| Rezervasyon | İletişim |
|---|---|
| ![Rezervasyon](docs/screenshots/03-rezervasyon.jpg) | ![İletişim](docs/screenshots/04-iletisim.jpg) |

| Giriş | Mobil menü |
|---|---|
| ![Giriş](docs/screenshots/05-giris.jpg) | ![Mobil menü](docs/screenshots/06-mobil-menu.jpg) |

### Admin paneli

| Özet | Ürünler |
|---|---|
| ![Özet](docs/screenshots/07-admin-ozet.jpg) | ![Ürünler](docs/screenshots/08-admin-urunler.jpg) |

| Ürün ekle | Teklifler |
|---|---|
| ![Ürün ekle](docs/screenshots/09-admin-urun-ekle.jpg) | ![Teklifler](docs/screenshots/12-admin-teklifler.jpg) |

| Rezervasyonlar | Mesajlar | Bülten aboneleri |
|---|---|---|
| ![Rezervasyonlar](docs/screenshots/10-admin-rezervasyonlar.jpg) | ![Mesajlar](docs/screenshots/11-admin-mesajlar.jpg) | ![Aboneler](docs/screenshots/13-admin-aboneler.jpg) |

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
   - Bağlantı adresi `CoffeeShop.API/appsettings.json` içindeki `ConnectionStrings:CoffeeShopConnection` anahtarında tanımlıdır, kendi SQL Server'ına göre düzenle.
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

## Bilinen notlar

- **Formlar:** Admin ekleme ve güncelleme formları ödevdeki örneğe uygun **Reactive Forms** (`FormGroup`, `patchValue`, `Validators`). Giriş ve ziyaretçi formları (rezervasyon, iletişim, bülten) `ngModel` ile yazıldı.
- **Tarih ve saat alanları** temanın Bootstrap 4 eklentisi yerine tarayıcının kendi `type="date"` / `type="time"` alanlarıdır (proje Bootstrap 5 kullanıyor).
- **Navbar:** Temadaki "Pages" açılır menüsü düz bağlantılara çevrildi.
- Yorumlar bölümündeki owl.carousel, veri geldikten sonra elle başlatılır ve sayfadan çıkılırken temizlenir.
- Ürün, banner vb. görsel alanları bir adres ister (ör. `img/menu-1.jpg` ya da bir URL). Dosya yükleme yoktur.

## Yol haritası

Adım adım ilerleme listesi için `YOL-HARITASI.md` dosyasına bakın.

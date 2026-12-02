# CoffeeShop API Tasarımı

Tarih: 1 Aralık 2026

## Amaç
`CoffeeApp Bootcamp Case Çalışması.md` ödevindeki backend'i sıfırdan, temiz bir .NET Web API olarak yazmak. Kodu Koray yazar, Claude anlatır ve kontrol eder. API bitince Angular tarafına geçilir.

## Yaklaşımlar
| Yol | Artı / eksi | Sonuç |
|---|---|---|
| Sıfırdan temiz API | Her satır bilinir; login yeniden kurulur | **Seçildi** |
| Eski API'ye devam | Hızlı; alakasız proje ve yarım değişiklikler | Elendi |
| Eskisini kopyalayıp temizlemek | Orta hız; anlaşılmayan kod taşınabilir | Elendi |

Eski proje (`MyAcademy.JwtWithIdentity`) değiştirilmez, bakmak için durur.

## Hedef olmayanlar
- Katmanlı mimari, repository, MediatR
- Dosya yükleme (görseller metin olarak URL veya yol tutar)
- Refresh token, e-posta gönderimi, canlıya yayın
- Bölüm başlıklarının ("Our Services" gibi) veritabanından gelmesi

## Teknik kararlar
- Konum: `backend/`, proje adı `CoffeeShop.API`
- .NET 8, Controller tabanlı Web API, Swagger (Bearer token giriş alanı açık)
- EF Core 8, SQL Server `localhost\SQLEXPRESS`, veritabanı `CoffeeShopDb`
- ASP.NET Core Identity (`int` anahtar) ve JWT, süre 60 dakika, `ClockSkew` sıfır
- JWT anahtarı ve ilk admin şifresi `dotnet user-secrets` içinde, repoya girmez
- Klasörler: `Entities`, `DTOs`, `Context`, `Controllers`, `Services`, `Options`
- Her modülün bir servisi vardır (`Services/<Modül>Services`, arayüz ve sınıf). Controller yalnızca servisi çağırır, `DbContext`'i servis kullanır. İstek gövdesi her zaman DTO'dur, entity değil
- Hata kodları: doğrulama 400, token yok 401, rol yetersiz 403, kayıt yok 404

- DTO ve entity eşleme Mapster ile (Koray'ın tercihi), elle eşleme yapılmaz

## Angular ile sözleşme
- Adres `https://localhost:7000`, CORS `http://localhost:4200`
- `POST /api/users/login` gövde `{userNameOrEmail, password}`, cevap `{token, expireTime}`
- Token içinde `userName`, `id`, `email` ve rol
- Kategori: `{id, name}`; güncelleme `PUT /api/categories`, id gövdede
- Diğer modüller aynı kalıp: `GET /`, `GET /{id}`, `POST /`, `PUT /`, `DELETE /{id}`

## Kimlik
- Açılışta `Admin` rolü ve ilk admin kullanıcısı yoksa oluşturulur
- `POST /api/users/register` açık kalır, yeni kullanıcıya rol verilmez (403 testi için)
- Rol oluşturma ve atama endpoint'i yoktur

## Entity'ler
| Entity | Alanlar (hepsinde `Id`) |
|---|---|
| Category | Name |
| Product | Name, Description, Price, ImageUrl, CategoryId |
| Banner | Title, Subtitle, Description, ImageUrl |
| About | Title, Subtitle, Story, Vision, ImageUrl |
| ServiceItem | Title, Description, Icon, ImageUrl |
| Testimonial | ClientName, Profession, Comment, ImageUrl |
| Reservation | Name, Email, Date, Time, PersonCount, Status, CreatedAt |
| ContactMessage | Name, Email, Subject, Message, IsRead, CreatedAt |
| ContactInfo | Address, Phone, Email, Description, Twitter, Facebook, LinkedIn, Instagram |
| OpenHour | DayRange, Hours |
| Offer | DiscountText, Title, Description, Placement |
| Subscriber | Email (tekil), CreatedAt |

Category silinirken bağlı ürün varsa silme reddedilir (400).

## Yetkiler
| Grup | Herkese açık | Sadece Admin |
|---|---|---|
| Category, Product, Banner, About, ServiceItem, Testimonial, ContactInfo, OpenHour, Offer | GET | POST, PUT, DELETE |
| Reservation, ContactMessage | POST | GET, PUT, DELETE |
| Subscriber | POST | GET, DELETE |

Ziyaretçi `Status`, `IsRead`, `CreatedAt` alanlarını gönderemez; sunucu belirler.

- Rezervasyon durumu: `Bekliyor`, `Onaylandı`, `İptal`. Geçmiş tarih reddedilir, kişi sayısı 1-20
- Saat `HH:mm` olarak alınır ve döner (`Converters/TimeOnlyJsonConverter`)
- Mesaj güncellemesi yalnızca `IsRead` değiştirir
- Kampanya `Placement`: `Home` ya da `Reservation`

## Yapım sırası
1. Proje, paketler, veritabanı bağlantısı
2. Identity, JWT login, admin seed
3. CORS ve middleware sırası, Swagger'da Bearer
4. Category (örnek controller)
5. Ara kontrol: mevcut Angular ile login ve kategori
6. Product, Banner, About, ServiceItem, Testimonial
7. Reservation, ContactMessage
8. ContactInfo, OpenHour, Offer, Subscriber
9. 401, 403 ve CRUD testleri

## Bitti sayılması için
- Herkese açık GET'ler token'sız çalışır
- Korumalı istekler token'sız 401, admin olmayan kullanıcıyla 403 döner
- Admin her modülde CRUD yapabilir
- Mevcut Angular login ve kategori ekranları yeni API ile çalışır

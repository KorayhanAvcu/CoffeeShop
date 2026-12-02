# CoffeeApp Yol Haritası

Sırayla git. Bir maddeyi bitirince `[ ]` işaretini `[x]` yap. Takıldığın yerde Claude'a madde numarasını ve hatayı yaz.

**Her aşamanın sonunda kaydet:**

```powershell
git add -A -- . ":!.claude"
git status          # listede istemediğin bir şey var mı, bak
git commit -m "Aşama X bitti"
git push
```

---

## Aşama 0: Hazırlık

- [x] 0.1 Yedek branch (`koray-calisma`) ve kendi GitHub repon
- [x] 0.2 Backend'i çalıştır: Visual Studio'da `backend/CoffeeShop.sln`, `https` profili, `F5`
  Swagger: `https://localhost:7000/swagger`
- [x] 0.3 İkinci terminalde Angular'ı çalıştır
  ```powershell
  cd frontend
  npm start
  ```
- [x] 0.4 `admin` kullanıcısıyla giriş yap (şifre `user-secrets` içindeki `AdminUser:Password`)
- [x] 0.5 Şunları dene ve sonucu not al:
  - Giriş yapmadan `/admin/categories` login'e atıyor mu?
  - Kategori ekle, güncelle, sil çalışıyor mu?
  - Güncelleme sayfasında F5'e basınca ne oluyor?

> Token süresi **60 dakika**.

---

## Aşama 1: Backend (tamamlandı)

Eski API yerine sıfırdan `backend/` (CoffeeShop API) yazıldı.

- [x] 1.1 Identity, JWT login, 5 yanlış denemede 5 dakika kilit
- [x] 1.2 Admin rolü ve kullanıcısı açılışta oluşuyor, rol endpoint'i yok
- [x] 1.3 CORS (`http://localhost:4200`), Swagger'da token girişi
- [x] 1.4 12 modül, her biri servis, DTO ve controller ile
- [x] 1.5 401, 403 ve doğrulama testleri

---

## Aşama 2: Angular giriş altyapısı

- [x] 2.1 **AuthService:** `isLoggedIn()` token'ın süresine de baksın (token içindeki `exp` saniye cinsinden)
- [x] 2.2 **Guard:** `router.navigate` yerine `router.createUrlTree(['/login'])` döndür
- [x] 2.3 **Interceptor:** API 401 dönerse logout yap ve login'e yönlendir (`catchError`)
- [x] 2.4 Test: `localStorage`'daki token'ı boz, admin sayfasında ne oluyor?

**Kavram:** *Guard* sayfaya girişi, *Interceptor* giden istekleri ve gelen cevapları kontrol eder. Asıl güvenlik backend'dedir.

---

## Aşama 3: Category'yi örnek modül yap (en önemlisi)

Diğer tüm modüller bundan kopyalanacak.

- [x] 3.1 Liste: `toSignal` yerine `signal<Category[]>([])`, gelen veriyi `set` ile yaz
- [x] 3.2 Silme: `window.location.reload()` yerine `update` ve `filter`
- [x] 3.3 HTML: `track $index` yerine `track item.id`
- [x] 3.4 Güncelle butonu veriyi router state ile `data` adıyla taşısın
- [x] 3.5 Güncelleme sayfası: state boşsa listeye yönlendir (F5 testi)
- [x] 3.6 Tipleri tamamla (`delete(id)` → `delete(id: number)`)
- [x] 3.7 Servisler `@Injectable({ providedIn: 'root' })` yapıldı (ödev metnindeki gibi)
- [x] 3.8 Admin create/update formları ödevdeki gibi Reactive Forms (`FormGroup`, `patchValue`) yapıldı; giriş ve ziyaretçi formları `ngModel` kaldı

---

## Aşama 4: Diğer modüller

Her modülü **baştan sona bitirip** sonrakine geç.

**Backend tamam.** Her modülde Angular tarafında yapılacaklar:

1. Angular: model → servis
2. Admin: liste, ekle, güncelle component'ları
3. Rotalar ve admin menü linki
4. Test (F5 dahil), commit

| Sıra | Modül | Herkese açık | Sadece Admin | Bitti |
|---|---|---|---|---|
| 4.1 | Product (Category'ye bağlı) | listele | ekle, güncelle, sil | [x] |
| 4.2 | Banner | listele | ekle, güncelle, sil | [x] |
| 4.3 | About | listele | ekle, güncelle, sil | [x] |
| 4.4 | Service | listele | ekle, güncelle, sil | [x] |
| 4.5 | Testimonial | listele | ekle, güncelle, sil | [x] |
| 4.6 | Reservation | gönder | listele, güncelle, sil | [x] |
| 4.7 | Contact mesajı | gönder | listele, oku, sil | [x] |
| 4.8 | İletişim bilgisi, çalışma saatleri | listele | yönet | [x] |
| 4.9 | Kampanya | listele | yönet | [x] |
| 4.10 | Bülten aboneliği | gönder | listele, sil | [x] |

> Angular'da `Service` adlı modül, `@Service` süslemesiyle karışabilir. Model adını `ServiceItem` gibi seçebilirsin.

---

## Aşama 5: Koppee arayüzü

- [x] 5.0 Admin panelinden örnek veri gir (tablolar boş, bölümler boş görünür)
- [x] 5.1 `ui-layout.html` içindeki `<head>` ve `<body>` etiketlerini temizle
- [x] 5.2 `about.html`, `service.html` gibi linkleri `routerLink` yap, sayfalarını oluştur
- [x] 5.3 Her bölümü ayrı component yap: navbar, banner, about, services, menu, reservation, testimonial, contact, footer
- [x] 5.4 Her component servisi `inject` etsin, veriyi signal ile bassın
- [x] 5.5 Rezervasyon, iletişim ve bülten formlarını API'ye bağla
- [x] 5.6 Slider ve açılır menüyü kontrol et: tema Bootstrap 4, projede Bootstrap 5 var (carousel BS5 oldu, açılır menü düz bağlantıya çevrildi, tarih/saat için tarayıcı alanları kullanıldı)
- [x] 5.7 jQuery birden fazla kez yükleniyor (`index.html` ve `angular.json`), teke indir

---

## Aşama 6: Teslim kontrolü

- [x] Giriş yapmadan admin adresi login'e yönlendiriyor
- [x] Token'sız POST, PUT, DELETE 401 dönüyor
- [x] Menü, kategori, hakkımızda, hizmet, yorum ve banner token'sız görünüyor
- [x] Her entity'nin ayrı servisi var ve `inject` ile kullanılıyor
- [x] Tüm listeler signal kullanıyor
- [x] Güncellemeler router state ile veri taşıyor
- [x] Çıkış Yap çalışıyor
- [x] Temada statik kalan bölüm yok
- [ ] Hocaya teslim: iki repo da (Angular ve backend) erişilebilir

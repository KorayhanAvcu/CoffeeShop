BOOTCAMP CASE ÇALIŞMASI · FULL-STACK PROJE UYGULAMASI 

# CoffeeApp: .NET Web API & Angular Uçtan Uca Geliştirme 

JWT Tabanlı Yetkilendirme, Signal ve State Mimarisi ile Admin Paneli Geliştirme ve Koppee Arayüzünün Dinamikleştirilmesi 

Backend: .NET Web API, JWT Authentication & Role UI Teması: Koppee (Derste Dahil Edilen Yetkilendirme Tema) Frontend: Angular (DI Servisler, Signal, Router State, Auth Referans Modül: Category (Birlikte Tamamlanan Guard) Yapı) 

## 01 Proje Özeti ve Çalışmanın Amacı 

Bu case çalışmasının amacı, derste temellerini attığımız CoffeeApp projesini uçtan uca çalışan, güvenli ve sürdürülebilir bir full-stack uygulamaya dönüştürmektir. Backend tarafında .NET Web API ve JWT Authentication kullanılarak erişim sınırları net biçimde belirlenecek; frontend tarafında ise Angular mimarisiyle hem son kullanıcıya hitap eden UI (Koppee) hem de yönetim işlemlerini barındıran Admin Paneli eksiksiz hale getirilecektir. 

Derste Category entity'si için baştan sona kurduğumuz servis, listeleme, ekleme, güncelleme ve silme akışı bu çalışmanın temel şablonudur. Sizden beklenen, bu mimari disiplini koruyarak projedeki diğer tüm entity'leri ve Koppee temasında statik kalmış tüm alanları canlı API verileriyle çalışır duruma getirmenizdir. 

#### REFERANS KURALI: CATEGORY STANDARDI 

Derste birlikte geliştirdiğimiz Category modülü; klasör organizasyonu, entity bazlı servis tasarımı, Dependency Injection kullanımı, signal ile veri listeleme ve state ile güncelleme ekranına veri taşıma konularında kesin referans olarak alınmalıdır. Diğer tüm modüller aynı kodlama ve mimari standartla tamamlanacaktır. 

## 02 Backend Mimarisi (.NET Web API & JWT Authentication) 

Backend katmanı, Angular uygulamasının hem herkese açık ziyaretçi sayfalarını hem de yalnızca yetkili yöneticilerin kullanabileceği operasyonları güvenli biçimde besleyecek şekilde yapılandırılmalıdır. Tüm endpoint'ler işlevine göre açıkça sınıflandırılmalı ve yetkisiz müdahalelere karşı korunmalıdır. 

CoffeeApp — Bootcamp Case Çalışması 

Page 1 of 7 

### 2.1. Kimlik Doğrulama (Authentication) ve Token Yönetimi 

Admin paneline giriş yapabilmek için API tarafında bir Auth / Login endpoint'i oluşturulmalıdır. Doğru kullanıcı bilgileri gönderildiğinde, kullanıcının kimlik ve rol bilgilerini ( ClaimTypes.Role , ClaimTypes.Name vb.) içeren imzalı bir JWT (JSON Web Token) üretilerek istemciye döndürülmelidir. 

- Token yapılandırmasında geçerli Issuer , Audience , güvenlik anahtarı ( SymmetricSecurityKey ) ve makul bir geçerlilik süresi ( Expiration ) tanımlanmalıdır. 

- Uygulama pipeline'ında app.UseAuthentication() çağrısı mutlaka app.UseAuthorization() öncesinde konumlandırılmalıdır. 

- Angular uygulamasının API'ye sorunsuz istek atabilmesi için uygun CORS politikası yapılandırılmalıdır. 

### 2.2. Endpoint Yetkilendirme Stratejisi (Herkese Açık vs. Sadece Admin) 

CoffeeApp projesi iki farklı kullanıcı profiline hizmet eder: siteyi ziyaret eden son kullanıcılar (UI) ve içeriği yöneten sistem yöneticileri (Admin). Bu nedenle controller veya action seviyesinde [AllowAnonymous] ve [Authorize] (rol bazlı Admin kontrolü dahil) öznitelikleri bilinçli biçimde uygulanmalıdır. 

|HTTP Metodu|İşlem Türü|Erişim Seviyesi|Kullanım Alanı ve Beklenen Davranış|
|---|---|---|---|
|POST|Admin Login|Herkese Açık|Kullanıcı bilgilerini doğrular ve başarılı girişte<br>geçerli JWT token üretir.|
|GET|Vitrin İçerik Listeleme|Herkese Açık|Kategori, ürün/menü, hakkımızda, hizmetler,<br>yorumlar ve banner verilerini Koppee UI<br>tarafına sunar.|
|POST|Ziyaretçi Form<br>Gönderimi|Herkese Açık|UI üzerinden yapılan masa rezervasyonu,<br>iletişim mesajı veya bülten kaydı işlemlerini<br>kabul eder.|
|POST / PUT /<br>DELETE|İçerik Yönetimi (CRUD)|Sadece Admin|Kategori, ürün, hizmet, hakkımızda, yorum<br>ve banner kayıtlarının ekleme, güncelleme<br>ve silme işlemlerini korur.|
|GET / PUT /<br>DELETE|Gelen Kayıt Yönetimi|Sadece Admin|Ziyaretçilerden gelen rezervasyon ve iletişim<br>mesajlarının listelenmesi, incelenmesi,<br>güncellenmesi ve silinmesini korur.|



Not: Yetkisiz bir kullanıcı korumalı bir endpoint'e istek gönderdiğinde API 401 Unauthorized , geçerli token'a sahip ancak Admin yetkisi olmayan bir kullanıcı erişmeye çalıştığında ise 403 Forbidden durum kodu döndürmelidir. 

CoffeeApp — Bootcamp Case Çalışması 

Page 2 of 7 

03 Frontend Mimarisi (Angular — UI ve Admin Yapısı) 

Angular projesi tek bir uygulama içerisinde iki net sorumluluk alanına ayrılmalıdır: son kullanıcıların gezindiği UI (Koppee) alanı ve yöneticilerin içerik ürettiği Admin Paneli. Her iki alanın kendi layout ve route düzenine sahip olması kod okunabilirliğini ve bakım kolaylığını sağlar. 

### 3.1. Component Ayrımı ve Modüler Organizasyon 

Component'lar kullanım alanlarına göre ui (veya public ) ile admin dizinleri altında düzenli biçimde konumlandırılmalıdır. UI tarafında Koppee temasının her bir bölümü (navbar, banner, hakkımızda, hizmetler, menü, rezervasyon, müşteri yorumları, iletişim, footer) kendi sorumluluğuna sahip component'lar halinde yönetilmelidir. Admin panelinde ise her entity için listeleme, ekleme ve güncelleme ekranları ayrı component'lar olarak kurgulanmalıdır. 

### 3.2. Entity Bazlı Servisler ve Dependency Injection (DI) 

Veri erişim katmanı component'lardan tamamen soyutlanmalıdır. Projedeki her bir entity için ayrı bir Angular Service (örneğin CategoryService , ProductService , AboutService , ReservationService vb.) oluşturulmalıdır. 

- Tüm servisler @Injectable({ providedIn: 'root' }) ile tanımlanmalı ve ilgili API endpoint'leri için gerekli CRUD metotlarını barındırmalıdır. 

- Servisler ilgili component'lar içerisine Angular Dependency Injection mekanizması ( inject(EntityService) veya constructor enjeksiyonu) ile dahil edilerek kullanılmalıdır. 

- Component dosyaları içerisinde doğrudan HttpClient çağrısı yapılmamalı; tüm tip güvenliği entity bazlı model/interface tanımları üzerinden sağlanmalıdır. 

### 3.3. Listeleme İşlemlerinde Signal Yapısı 

Hem Admin panelindeki yönetim tablolarında hem de Koppee UI tarafındaki dinamik içerik listelerinde veri tutma ve ekrana yansıtma işlemleri Angular Signal yapısı ile gerçekleştirilmelidir. Klasik dizi değişkenleri yerine reaktif signal<T[]>([]) kullanımı zorunludur. 

- Servis çağrısı tamamlandığında dönen veri this.items.set(response) ile signal içerisine yazılmalıdır. 

- Admin panelinde bir kayıt silindiğinde sayfa yenilemeye gerek kalmadan this.items.update(list => list.filter(...)) yöntemiyle arayüz anlık olarak 

- güncellenmelidir. 

- HTML şablonlarında veriler @for (item of items(); track item.id) yapısıyla performanslı biçimde dönülmelidir. 

### 3.4. Güncelleme İşlemlerinde State ile Veri Taşıma 

Admin panelinde bir listedeki satırın "Güncelle" butonuna tıklandığında, o satıra ait mevcut veri Angular Router State mekanizması ile güncelleme component'ına taşınmalıdır. Böylece güncelleme formu açıldığında ilgili kaydın bilgileri doğrudan form alanlarına doldurulmuş olarak gelir. 

CoffeeApp — Bootcamp Case Çalışması 

Page 3 of 7 

// 1. Listeleme Component'ı (Örn: CategoryListComponent — Referans Akış) goToUpdate(item: CategoryModel): void { this.router.navigate(['/admin/categories/update'], { state: { data: item } }); } // 2. Güncelleme Component'ı (Örn: CategoryUpdateComponent) ngOnInit(): void { const rowData = history.state?.data as CategoryModel | undefined; if (!rowData) { this.router.navigate(['/admin/categories']); return; } this.updateForm.patchValue(rowData); } 

Önemli Kontrol: Kullanıcı güncelleme sayfasına doğrudan URL yazarak girerse veya sayfayı yenilediğinde state bilgisi boş gelirse, uygulama hata vermemeli; güvenli biçimde ilgili liste sayfasına yönlendirme yapmalıdır. 

## 04 Admin Paneli Güvenliği (Login, Guard ve Token Akışı) 

Admin paneli tamamen koruma altında olmalıdır. Oturum açmamış hiçbir kullanıcı, URL adresini doğrudan tarayıcıya yazsa dahi admin rotalarına erişememelidir. 

### 4.1. Giriş (Login) ve Oturum Yönetimi 

Admin girişi için ayrı bir LoginComponent ve kimlik doğrulama süreçlerini yöneten bir AuthService oluşturulmalıdır. Başarılı giriş sonrasında backend'den dönen JWT token istemci tarafında (örneğin localStorage ) saklanmalı ve kullanıcı admin paneline yönlendirilmelidir. Admin panelinde yer alacak "Çıkış Yap (Logout)" işlemi ise saklanan token'ı temizleyerek kullanıcıyı login ekranına veya ana sayfaya döndürmelidir. 

### 4.2. Route Guard ile Erişim Koruması 

Angular route yapılandırmasında admin paneline ait ana rota (ve altındaki tüm çocuk rotalar) bir Auth Guard ( canActivate / canActivateChild ) ile korunmalıdır. 

- Guard, kullanıcının geçerli bir token'a sahip olup olmadığını (mümkünse token süresinin dolup dolmadığını da) AuthService üzerinden denetlemelidir. 

- Giriş yapmamış veya oturumu geçersiz olan kullanıcıların erişimi false döndürülerek engellenmeli ve router.createUrlTree(['/login']) ile login sayfasına yönlendirme yapılmalıdır. 

CoffeeApp — Bootcamp Case Çalışması 

Page 4 of 7 

### 4.3. HTTP Interceptor ile Otomatik Token Ekleme 

Korumalı backend endpoint'lerine yapılan her istekte token'ı servislerde tek tek elle eklemek yerine bir HTTP Interceptor yazılmalıdır. Interceptor, mevcut token varsa isteğin başlığına Authorization: Bearer <token> bilgisini otomatik olarak eklemeli; API'den 401 Unauthorized dönmesi durumunda oturumu sonlandırarak kullanıcıyı login ekranına yönlendirmelidir. 

## 05 Koppee Temasının Tamamlanması ve Modül Kapsamı 

Derste projeye birlikte dahil ettiğimiz Koppee temasındaki statik HTML içerikleri dinamik hale getirilecektir. Aşağıdaki tablo, Category referans modülü esas alınarak tamamlanması beklenen temel Koppee bölümlerini ve hem UI hem de Admin tarafındaki karşılıklarını özetlemektedir. 

|Modül / Entity|Durum|UI Tarafı (Koppee)|Admin Paneli & Backend Beklentisi|
|---|---|---|---|
|Category|Referans|Menü kategorilerinin<br>listelenmesi ve<br>ürünlerle<br>ilişkilendirilmesi|Birlikte tamamlanan servis, Signal listeleme<br>ve State güncelleme standardı.|
|Product / Menu|Tamamlanacak|Kategoriye göre kahve<br>ve ürünlerin görsel,<br>fiyat ve açıklama ile<br>gösterimi|Kategori seçimiyle ürün ekleme, Signal ile<br>listeleme, State ile güncelleme ve silme.|
|Banner / Slider|Tamamlanacak|Ana sayfa üst<br>karşılama alanındaki<br>başlık, alt başlık ve<br>görsellerin<br>dinamikleşmesi|Banner/slider kayıtlarının Admin üzerinden<br>ekleme, güncelleme ve silme yönetimi.|
|About|Tamamlanacak|Hakkımızda (Hikayemiz<br>/ Vizyonumuz) metin ve<br>görsel alanlarının<br>API'den gelmesi|Hakkımızda içeriğinin Admin panelinde<br>listelenmesi ve State yapısıyla<br>güncellenmesi.|
|Service|Tamamlanacak|Koppee "Hizmetlerimiz"<br>kartlarının dinamik<br>olarak Signal üzerinden<br>basılması|Hizmet kayıtları için ayrı servis, DI kullanımı<br>ve tam CRUD yönetimi.|
|Testimonial|Tamamlanacak|Müşteri yorumları<br>bölümünün dinamik<br>verilerle gösterilmesi|Müşteri yorumlarının Admin panelinde<br>yönetilmesi (CRUD).|
|Reservation|Tamamlanacak|Koppee masa<br>rezervasyon formunun<br>public API endpoint'ine<br>kayıt göndermesi|Gelen rezervasyonların sadece Admin<br>tarafından görüntülenmesi, güncellenmesi<br>ve silinmesi.|



CoffeeApp — Bootcamp Case Çalışması 

Page 5 of 7 

|Modül / Entity|Durum|UI Tarafı (Koppee)|Admin Paneli & Backend Beklentisi|
|---|---|---|---|
|Contact /<br>Message|Tamamlanacak|İletişim bilgilerinin<br>gösterimi ve ziyaretçi<br>mesaj formunun API'ye<br>bağlanması|Gelen mesajların sadece Admin yetkisiyle<br>listelenmesi, okunması ve silinmesi.|
|Tema Eksik<br>Alanları|Tamamlanacak|Kampanya/özel teklif,<br>bülten aboneliği,<br>çalışma saatleri ve<br>footer iletişim alanları|Projeye dahil edilen Koppee temasında<br>statik kalmış diğer tüm blokların<br>dinamikleştirilmesi.|



Önemli: Yukarıdaki tablo Koppee temasındaki ana bölümleri esas almaktadır. Birlikte dahil ettiğimiz tema dosyasında bulunan ve henüz dinamik veriye bağlanmamış tüm alt sayfalar veya bileşenler aynı mimari yaklaşımla eksiksiz tamamlanmalıdır. 

## 06 Adım Adım Geliştirme Yol Haritası 

Çalışmayı karmaşa yaşamadan ve katmanlar arası kopukluk oluşmadan ilerletmek için aşağıdaki sırayı takip etmeniz önerilir: 

1. Backend Endpoint ve JWT Kurulumu: Eksik entity'lerin controller ve DTO katmanlarını tamamlayın. JWT authentication servisini yapılandırın ve tüm endpoint'lere doğru [AllowAnonymous] / [Authorize] kurallarını ekleyin. 

2. Angular Auth, Guard ve Interceptor Altyapısı: AuthService , LoginComponent , authGuard ve authInterceptor yapılarını kurup admin rotalarını koruma altına alın. 

3. Entity Servislerinin Oluşturulması: CategoryService yapısını örnek alarak diğer tüm entity'ler için ayrı Angular servislerini ve TypeScript modellerini oluşturun. 

4. Admin Paneli CRUD Ekranları: Her entity için listeleme ekranlarında signal , güncelleme ekranlarında ise Router state yapısını kullanarak admin yönetim sayfalarını tamamlayın. 

5. Koppee UI Entegrasyonu: UI tarafındaki tüm component'lara ilgili servisleri Dependency Injection ile bağlayın, verileri signal ile ekrana basın ve rezervasyon/iletişim formlarını canlı API'ye bağlayın. 

6. Uçtan Uca Güvenlik ve Akış Testi: Oturum açmadan admin paneline erişmeye çalışarak guard davranışını; geçersiz/eksik token ile korumalı endpoint'lere istek atarak API güvenliğini ve tüm CRUD işlemlerini uçtan uca doğrulayın. 

## 07 Değerlendirme Kriterleri ve Teslim Kontrol Listesi 

Projenizin değerlendirilmesi yalnızca ekranların çalışmasına değil, derste belirlenen mimari ilkelere ne kadar sadık kalındığına göre yapılacaktır. 

CoffeeApp — Bootcamp Case Çalışması 

Page 6 of 7 

|Değerlendirme Alanı|Beklenen Teknik Yeterlilik|
|---|---|
|Backend & JWT Yetkilendirme|.NET Web API üzerinde çalışan JWT üretimi, doğru middleware<br>sıralaması ve Public / Admin endpoint ayrımının eksiksiz uygulanması.|
|Angular Servis & DI Mimarisi|Her entity için ayrı servis oluşturulması, component'ların servisleri<br>Dependency Injection ile tüketmesi ve temiz tip tanımları.|
|Signal ile Listeleme|UI ve Admin listeleme işlemlerinin tamamında<br>signalyapısının<br>kullanılması ve silme/güncelleme sonrası reaktif ekran yenilenmesi.|
|State ile Güncelleme Akışı|Admin tablosundaki ilgili satır verisinin Router<br>stateile güncelleme<br>component'ına taşınması ve boş state senaryosunun yönetilmesi.|
|Admin Paneli Guard Koruması|Login yapmamış kullanıcıların admin rotalarına erişiminin Guard ile<br>engellenmesi, Interceptor üzerinden token gönderimi ve çalışan Logout<br>akışı.|
|Koppee UI & Category Uyumu|Koppee temasındaki eksik/statik alanların tamamının<br>dinamikleştirilmesi ve tüm modüllerin dersteki<br>Categorystandardıyla<br>tutarlı olması.|



### Teslim Öncesi Kontrol Listesi 

- Giriş yapmadan tarayıcıdan doğrudan admin paneli URL'ine gidildiğinde Guard devreye girip Login sayfasına yönlendiriyor mu? 

- Token olmadan admin CRUD endpoint'lerine (POST/PUT/DELETE) istek atıldığında API 401 Unauthorized dönüyor mu? 

- UI tarafında yer alan menü, kategori, hakkımızda, hizmetler, yorumlar ve banner verileri token gerekmeden görüntülenebiliyor mu? 

- Her entity için ayrı bir Angular Service tanımlanıp ilgili component'lara Dependency Injection ile inject edildi mi? 

- Tüm listeleme işlemlerinde Angular signal yapısı aktif olarak kullanılıyor mu? 

- Admin güncelleme işlemlerinde ilgili satır verisi Router state yapısı ile güncelleme component'ına taşınıyor mu? 

- Koppee temasında statik kalmış veya eksik bırakılmış herhangi bir bölüm kaldı mı? 

CoffeeApp — Bootcamp Case Çalışması 

Page 7 of 7 


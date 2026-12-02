# Angular Öğrenme Rehberi (bu projeden)

Bu rehberdeki kodların hepsi projeden alınmıştır. Önce **temel yapı**, sonra **admin tarafı**, sonra **kullanıcı (UI) tarafı** anlatılır.

> Durum: Bölüm 1, 2 ve 3 tamam. Bölüm 4 (UI) kısmen yazıldı, sonundaki "Yazılacaklar" listesine bak.

---

## 1. Temel yapı: her şey nasıl bağlanıyor

```
src/
├── app/                 rotalar + uygulama ayarı
├── layouts/             sayfa kabukları (ui-layout, admin-layout)
├── ui-components/       ziyaretçinin gördüğü bölümler
├── admin-components/    yönetim paneli sayfaları (list / create / update)
├── services/            API ile konuşan sınıflar
├── models/              API'den gelen verinin TypeScript şekli
├── guards/              sayfaya girişi kontrol eder
└── interceptors/        her HTTP isteğine müdahale eder
```

**Akış:** Tarayıcı adresi → `app.routes.ts` hangi component'i açacağını seçer → component bir **service** çağırır → service `HttpClient` ile API'ye gider → cevap **signal**'e yazılır → şablon (`html`) signal'i ekrana basar.

### 1.1 Uygulama ayarı (`app/app.config.ts`)

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
```

- `provideRouter`: rotaları etkinleştirir. `withComponentInputBinding()` route'daki `data`'yı component'in `input()` alanlarına otomatik verir (Bölüm 4'te kullanılıyor).
- `provideHttpClient(withInterceptors([...]))`: `HttpClient`'ı açar ve her isteğe `authInterceptor`'ı bağlar.

### 1.2 Model (`models/product.ts`)

Model, API'nin döndürdüğü JSON'un şeklidir. Sadece tip bilgisidir, çalışma anında bir şey yapmaz.

```ts
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  categoryName: string;
}
```

### 1.3 Service (`services/category-service.ts`)

Service, API ile konuşan sınıftır. Component'ler API'yi doğrudan çağırmaz, service'i kullanır.

```ts
@Injectable({ providedIn: 'root' })
export class CategoryService {
  private http = inject(HttpClient);
  baseUrl = 'https://localhost:7000/api/categories/';

  getAll()                   { return this.http.get<Category[]>(this.baseUrl); }
  getById(id: number)        { return this.http.get<Category>(this.baseUrl + id); }
  create(model: Category)    { return this.http.post<Category>(this.baseUrl, model); }
  update(model: Category)    { return this.http.put<void>(this.baseUrl, model); }
  delete(id: number)         { return this.http.delete<void>(this.baseUrl + id); }
}
```

Bilmen gerekenler:
- `@Injectable({ providedIn: 'root' })`: Angular bu sınıftan **tek bir örnek** üretir, her yerde kullanılabilir.
- `inject(HttpClient)`: bağımlılık enjeksiyonu (DI). Constructor yerine `inject()` kullanıyoruz.
- `http.get<Category[]>()` bir **Observable** döndürür. Biri `.subscribe()` demedikçe istek **gitmez**.
- Güncelleme `PUT` ile gövdede gider (`id` modelin içindedir), silme `DELETE /id`.

### 1.4 Signal nedir? (ödevin zorunlu tuttuğu şey)

Signal, değeri değişince ekranı otomatik güncelleyen bir kutudur.

```ts
categories = signal<Category[]>([]);   // oluştur
this.categories.set(response);         // değeri değiştir
this.categories.update(l => l.filter(c => c.id !== 3)); // eskisine göre değiştir
categories()                            // oku (parantezle!)
```

`computed`, başka signal'lerden **türetilen** değerdir. Kaynakları değişince kendiliğinden yeniden hesaplanır:

```ts
search = signal('');
filtered = computed(() => {
  const term = this.search().trim().toLowerCase();
  return this.categories().filter((c) => c.name.toLowerCase().includes(term));
});
```

Şablonda `@for` ile döngü (yeni kontrol akışı):

```html
@for (item of filtered(); track item.id) {
  <tr>...</tr>
} @empty {
  <tr><td>Kayıt yok</td></tr>
}
```

`track item.id`, Angular'a "hangi satır hangisi" bilgisini verir, performans içindir ve **zorunludur**.

---

## 2. Giriş, güvenlik ve admin kabuğu

### 2.1 Rotalar (`app/app.routes.ts`)

```ts
export const routes: Routes = [
  // UI
  { path: '', component: UiLayout, children: [
    { path: '', component: Home },
    { path: 'about', component: Page, data: { title: 'Hakkımızda', section: 'about' } },
    // ... services, menu, reservation, testimonial, contact
    { path: 'login', component: Login }
  ]},

  // Admin
  { path: 'admin', component: AdminLayout, canActivateChild: [authGuard], children: [
    { path: '', component: Dashboard },
    { path: 'categories', component: CategoryList },
    { path: 'categories/create', component: CategoryCreate },
    { path: 'categories/update', component: CategoryUpdate },
    // ... diğer modüller aynı kalıp
  ]},

  { path: '**', redirectTo: '' }
];
```

- **`children`**: ana component (`UiLayout`/`AdminLayout`) bir çerçevedir, içinde `<router-outlet>` vardır, alt sayfa oraya yüklenir.
- **`canActivateChild: [authGuard]`**: `/admin` altındaki **tüm** sayfalar guard'dan geçer.
- **`'**'`**: tanımsız adres ana sayfaya yönlenir. En sonda olmalı.

### 2.2 Giriş (`ui-components/login/login.ts`)

```ts
login() {
  this.authService.login(this.userLogin).subscribe({
    next: (value) => {
      localStorage.setItem('token', value.token);
      const decoded = this.authService.decodeToken(value.token);
      localStorage.setItem('userName', decoded.userName ?? '');
      this.router.navigate(['/admin']);
    },
    error: (err: HttpErrorResponse) => {
      this.errorMessage.set(err.status === 429 ? err.error : 'Kullanıcı Adı/Email veya Şifre Hatalı');
    },
  });
}
```

Akış: API `token` (JWT) döndürür → `localStorage`'a yazılır → `/admin`'e gidilir. Bu form `ngModel` ile yazıldı (Template-driven).

### 2.3 AuthService (`services/auth-service.ts`)

```ts
isLoggedIn() {
  const token = localStorage.getItem('token');
  if (!token) return false;
  try {
    const { exp } = this.decodeToken(token);
    return !!exp && exp * 1000 > Date.now(); // exp saniye, Date.now() milisaniye
  } catch {
    return false; // bozuk token
  }
}

logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('userName');
  return this.router.navigate(['/login']);
}
```

JWT'nin içinde bitiş zamanı (`exp`) vardır. `jwt-decode` paketiyle okunur. Süresi dolmuş token "giriş yapılmamış" sayılır.

### 2.4 Guard (`guards/auth-guard.ts`)

```ts
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isLoggedIn()) return true;
  return router.createUrlTree(['/login']);   // girişsizse /login'e yönlendir
};
```

### 2.5 Interceptor (`interceptors/authinterceptor.ts`)

Her giden isteğe token ekler, 401 gelirse oturumu kapatır:

```ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = localStorage.getItem('token');
  const request = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) authService.logout();
      return throwError(() => error);
    }),
  );
};
```

> **Önemli ayrım:** Guard ve interceptor sadece **kullanıcı deneyimi** içindir. Asıl güvenlik **backend'dedir**: token'sız `POST/PUT/DELETE` istekleri API'de `401` döner. Tarayıcıdaki kontroller aşılabilir, API'dekiler aşılamaz.

### 2.6 Admin kabuğu (`layouts/admin-layout`)

Yan menü ve üst çubuk sabit, ortadaki `<router-outlet>` değişir:

```html
<a routerLink="/admin/products" routerLinkActive="active">Ürünler</a>
...
<router-outlet></router-outlet>
```

`routerLink` sayfa yenilemeden geçiş yapar, `routerLinkActive` aktif linke `active` sınıfı ekler.

---

## 3. Admin tarafı: bir modül nasıl yazılır (Kategori örneği)

Her modül aynı kalıptır: **List + Create + Update**. Birini öğrenirsen 12'sini bilirsin.

### 3.1 Liste (`category-list.ts`)

```ts
export class CategoryList implements OnInit {
  private categoryService = inject(CategoryService);
  categories = signal<Category[]>([]);

  ngOnInit() {
    this.categoryService.getAll().subscribe({
      next: (response) => this.categories.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: Category) {
    if (!confirm(`"${item.name}" silinsin mi?`)) return;
    this.categoryService.delete(item.id).subscribe({
      next: () => this.categories.update((list) => list.filter((c) => c.id !== item.id)),
      error: (err: HttpErrorResponse) => { if (err.status === 400) alert(err.error); },
    });
  }
}
```

- `ngOnInit`: component açılınca bir kez çalışır, veriyi burada çekeriz.
- `subscribe({ next, error })`: cevap gelince `next`, hata olursa `error` çalışır.
- Silince listeyi **yeniden çekmiyoruz**, `update` ile silineni diziden çıkarıyoruz. Ekran hemen güncellenir.

### 3.2 "Güncelle" butonu ve Router State

Listeden güncelleme sayfasına **seçilen satırı** taşırız (`category-list.html`):

```html
<a routerLink="update" [state]="{ data: item }">Güncelle</a>
```

`[state]` veriyi adres çubuğuna yazmadan tarayıcının `history.state`'ine koyar.

### 3.3 Güncelleme: Reactive Forms (`category-update.ts`)

```ts
export class CategoryUpdate implements OnInit {
  private fb = inject(NonNullableFormBuilder);

  updateForm = this.fb.group({ id: 0, name: ['', Validators.required] });

  ngOnInit() {
    const rowData = history.state?.data as Category | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/categories']);
      return;
    }
    this.updateForm.patchValue(rowData);   // veriyi forma doldur
  }

  update() {
    this.categoryService.update(this.updateForm.getRawValue() as Category).subscribe({
      next: () => this.router.navigate(['/admin/categories']),
    });
  }
}
```

Şablonu (`category-update.html`):

```html
<form [formGroup]="updateForm" (ngSubmit)="update()">
  <input id="name" type="text" formControlName="name" required />
  <button type="submit" [disabled]="updateForm.invalid">Güncelle</button>
  <a routerLink="/admin/categories">Vazgeç</a>
</form>
```

Anlaman gerekenler:
- **`FormGroup`** formun TypeScript'teki modelidir, alanlar `FormControl`'dür. `fb.group({...})` bunları kısa yoldan kurar.
- **`['', Validators.required]`**: başlangıç değeri + doğrulama kuralı. Boşsa form `invalid` olur, buton pasifleşir.
- **`formControlName="name"`**: HTML alanını `FormGroup`'taki `name` kontrolüne bağlar. `[formGroup]` etiketi forma hangi grubu kullanacağını söyler.
- **`patchValue(rowData)`**: ödevin istediği şey. Nesnedeki alanları forma doldurur.
- **`getRawValue()`**: formun tüm değerlerini düz nesne olarak verir, API'ye bunu göndeririz.
- **`NonNullableFormBuilder`**: alanlar `null` olamaz, tipler daha temiz çıkar.
- **`history.state?.data`**: `?.` "state yoksa hata verme, `undefined` dön" demektir. Kullanıcı güncelleme adresine doğrudan girerse (veya sayfayı yenilerse) state boş gelir, bu yüzden listeye döndürürüz. Ödevde "önemli kontrol" olarak geçer.
- **Reservation örneği:** API saati `18:30:00` döner ama `<input type="time">` `HH:mm` ister, o yüzden `time: rowData.time.slice(0, 5)`.

### 3.4 Ekleme (`category-create.ts`)

Güncellemeyle aynı, tek fark `patchValue` yok ve `create()` çağrılır:

```ts
createForm = this.fb.group({ id: 0, name: ['', Validators.required] });

create() {
  this.categoryService.create(this.createForm.getRawValue() as Category).subscribe({
    next: () => this.router.navigate(['/admin/categories']),
  });
}
```

### 3.5 Select (açılır liste) örneği: Ürün

Ürün formunda kategori seçilir. Kategoriler API'den gelir ve `@for` ile `<option>` olur:

```html
<select formControlName="categoryId">
  <option [ngValue]="0">Kategori seç</option>
  @for (c of categories(); track c.id) {
    <option [ngValue]="c.id">{{ c.name }}</option>
  }
</select>
```

`[ngValue]` sayı olarak bağlar (düz `value` metin olurdu). Kategori için `Validators.min(1)` kullanılır, böylece "Kategori seç" (0) geçersiz sayılır.

### 3.6 Pipe örneği (`contact-message-list`)

```html
{{ item.createdAt | date: 'dd.MM.yyyy HH:mm' }}
```

`| date` bir **pipe**'dır, değeri gösterirken biçimlendirir. Component'in `imports: [DatePipe]` listesinde olmalı.

### 3.7 Özel modüller

- **Mesajlar:** `toggleRead(item)` okundu/okunmadı değiştirir, backend yalnızca `{ id, isRead }` kabul eder.
- **Rezervasyon:** ekleme yok (ziyaretçi formundan gelir), yalnızca durum güncelleme.
- **Aboneler:** yalnızca liste ve silme.
- **Özet (Dashboard):** `computed` ile ortalama fiyat, en pahalı ürün, kategori başına ürün sayısı hesaplanır.

### 3.8 Yeni modül eklemek için sırayla

1. `ng g interface models/xyz --path=src` → modeli yaz
2. `ng g s services/xyz-service --path=src --skip-tests` → `@Injectable({ providedIn: 'root' })` yap, 5 metodu yaz
3. `ng g c admin-components/xyzs/xyz-list --path=src` (create ve update için de)
4. `app.routes.ts`'e 3 rota, `admin-layout.html`'e menü linki ekle

---

## 4. Kullanıcı (UI) tarafı

### 4.1 Sayfa kabuğu

`UiLayout` navbar + sayfa + footer'ı sabit tutar:

```html
<app-navbar></app-navbar>
<router-outlet></router-outlet>
<app-footer></app-footer>
```

### 4.2 Route `data` → component `input` (Page component)

`/about`, `/services`, `/menu` ... aynı `Page` component'ini kullanır, fark `data`'dadır:

```ts
{ path: 'about', component: Page, data: { title: 'Hakkımızda', section: 'about' } }
```

`withComponentInputBinding()` açık olduğu için `data` içindeki alanlar `Page`'in `title = input('')` ve `section = input('')` alanlarına **kendiliğinden** gelir. Şablon `section()` değerine göre `@switch` ile ilgili bölümü gösterir.

### 4.3 Menü: veriyi gruplamak (`ui-components/menu/menu.ts`)

```ts
export class Menu implements OnInit {
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);

  lira = (value: number) =>
    value.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 });
  categories = signal<Category[]>([]);
  products = signal<Product[]>([]);

  // Her kategori için ürün listesi; ürünü olmayan kategori gösterilmez
  groups = computed(() =>
    this.categories()
      .map((c) => ({ category: c, items: this.products().filter((p) => p.categoryId === c.id) }))
      .filter((g) => g.items.length > 0),
  );

  ngOnInit() {
    this.categoryService.getAll().subscribe({ next: (r) => this.categories.set(r) });
    this.productService.getAll().subscribe({ next: (r) => this.products.set(r) });
  }
}
```

İki ayrı API çağrısı iki signal'e yazılır, `groups` ikisinden **türetilir**. Biri geç gelse bile `computed` kendiliğinden güncellenir. Şablonda iç içe `@for` (kategori → ürün) ve boş resim için yedek: `[src]="p.imageUrl || 'img/menu-1.jpg'"`.

### 4.4 Ziyaretçi formlarında düz metin cevap (`reservation-service.ts`)

Backend'in `POST` uçları `201` ile **düz metin** döner ("Rezervasyonunuz alındı."). `HttpClient` varsayılan olarak JSON bekler ve metni parse edemeyip hata verir. Çözüm:

```ts
create(model: { name: string; email: string; date: string; time: string; personCount: number }) {
  return this.http.post(this.baseUrl, model, { responseType: 'text' });
}
```

> Bu, projede bulduğumuz gerçek bir hataydı: kayıt yapılıyordu ama form "gönderilemedi" gösteriyordu.

---

## Yazılacaklar (bu rehberde henüz yok)

UI tarafının şu bölümleri koddan okunup eklenecek:

- [ ] Navbar (`routerLinkActive`, Bootstrap 5 `data-bs-*` açılır menü)
- [ ] Footer (iletişim ve çalışma saati verisi, bülten formu ve başarı/hata mesajı)
- [ ] Rezervasyon ve İletişim formlarının component kodu (`ngModel`, form sıfırlama)
- [ ] Yorumlar: owl carousel'i Angular'da başlatma (`afterNextRender`, `viewChild`, `ngOnDestroy` ile temizlik)
- [ ] Carousel, Hakkımızda, Hizmetler, Teklif bölümleri (API'den veri → şablon)
- [ ] Sık yapılan hatalar ve sözlük (signal, computed, DI, Observable, guard, interceptor)

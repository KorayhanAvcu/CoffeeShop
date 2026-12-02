using System.Text;
using CoffeeShop.API.Context;
using CoffeeShop.API.Converters;
using CoffeeShop.API.Entities;
using CoffeeShop.API.Options;
using CoffeeShop.API.Services;
using CoffeeShop.API.Services.SubscriberServices;
using CoffeeShop.API.Services.ContactMessageServices;
using CoffeeShop.API.Services.ReservationServices;
using CoffeeShop.API.Services.OfferServices;
using CoffeeShop.API.Services.OpenHourServices;
using CoffeeShop.API.Services.ContactInfoServices;
using CoffeeShop.API.Services.BannerServices;
using CoffeeShop.API.Services.TestimonialServices;
using CoffeeShop.API.Services.ServiceItemServices;
using CoffeeShop.API.Services.AboutServices;
using CoffeeShop.API.Services.CategoryServices;
using CoffeeShop.API.Services.JwtServices;
using CoffeeShop.API.Services.ProductServices;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Veritabanı bağlantısı
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("CoffeeShopConnection")));

// Kullanıcı ve rol yönetimi
builder.Services.AddIdentity<AppUser, AppRole>(options =>
{
    options.User.RequireUniqueEmail = true;

    // 5 yanlış denemeden sonra hesap 5 dakika kilitlenir
    options.Lockout.MaxFailedAccessAttempts = 5;
    options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(5);
    options.Lockout.AllowedForNewUsers = true;
}).AddEntityFrameworkStores<AppDbContext>();

// JWT ayarları ve token servisi
builder.Services.Configure<JwtOptions>(builder.Configuration.GetSection("JwtOptions"));
builder.Services.AddScoped<IJwtService, JwtService>();
builder.Services.AddScoped<ICategoryService, CategoryService>();
builder.Services.AddScoped<IProductService, ProductService>();
builder.Services.AddScoped<IBannerService, BannerService>();
builder.Services.AddScoped<ITestimonialService, TestimonialService>();
builder.Services.AddScoped<IServiceItemService, ServiceItemService>();
builder.Services.AddScoped<IAboutService, AboutService>();
builder.Services.AddScoped<ISubscriberService, SubscriberService>();
builder.Services.AddScoped<IContactMessageService, ContactMessageService>();
builder.Services.AddScoped<IReservationService, ReservationService>();
builder.Services.AddScoped<IOfferService, OfferService>();
builder.Services.AddScoped<IOpenHourService, OpenHourService>();
builder.Services.AddScoped<IContactInfoService, ContactInfoService>();

// Gelen token'ın doğrulanması (AddIdentity'den sonra olmalı)
var jwt = builder.Configuration.GetSection("JwtOptions").Get<JwtOptions>()!;

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
}).AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwt.Issuer,
        ValidAudience = jwt.Audience,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt.Key)),
        ClockSkew = TimeSpan.Zero
    };
});
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod());
});
builder.Services.AddControllers()
    .AddJsonOptions(options => options.JsonSerializerOptions.Converters.Add(new TimeOnlyJsonConverter()));
builder.Services.AddEndpointsApiExplorer();

// Swagger'da token girişi (sağ üstteki Authorize butonu)
builder.Services.AddSwaggerGen(options =>
{
    var scheme = new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "Bearer" }
    };

    options.AddSecurityDefinition("Bearer", scheme);
    options.AddSecurityRequirement(new OpenApiSecurityRequirement { { scheme, Array.Empty<string>() } });
});

var app = builder.Build();

// Admin rolü ve ilk admin kullanıcısı
using (var scope = app.Services.CreateScope())
{
    await IdentitySeeder.SeedAsync(scope.ServiceProvider, app.Configuration);
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
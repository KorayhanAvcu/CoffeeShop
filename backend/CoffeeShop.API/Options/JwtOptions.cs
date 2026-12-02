namespace CoffeeShop.API.Options
{
    public class JwtOptions
    {
        // tokeni kim verdi
        public string Issuer { get; set; } = string.Empty;
        // token kimin için
        public string Audience { get; set; } = string.Empty;
        //imza anahtarı
        public string Key { get; set; } = string.Empty;
        //gecerlilik süresi
        public int ExpireInMinutes { get; set; }
    }
}

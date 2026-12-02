using System.Globalization;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace CoffeeShop.API.Converters
{
    // HTML'in <input type="time"> alanı "18:30" gönderir; .NET 8 varsayılan olarak saniye ister.
    public class TimeOnlyJsonConverter : JsonConverter<TimeOnly>
    {
        private static readonly string[] Formats = ["HH:mm", "HH:mm:ss"];

        public override TimeOnly Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
        {
            if (reader.TokenType == JsonTokenType.String &&
                TimeOnly.TryParseExact(reader.GetString(), Formats, CultureInfo.InvariantCulture,
                    DateTimeStyles.None, out var time))
            {
                return time;
            }

            throw new JsonException("Saat HH:mm biçiminde olmalı.");
        }

        public override void Write(Utf8JsonWriter writer, TimeOnly value, JsonSerializerOptions options)
        {
            writer.WriteStringValue(value.ToString("HH:mm", CultureInfo.InvariantCulture));
        }
    }
}

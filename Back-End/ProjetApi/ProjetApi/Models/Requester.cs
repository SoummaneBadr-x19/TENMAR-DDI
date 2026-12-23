using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization; // Darouri t-zid hada

namespace ProjetApi.Models
{
    public class Requester
    {
        public string? Id { get; set; }

        [Required]
        public string? NomComplet { get; set; }
        public string? Service { get; set; }
        public string? Fonction { get; set; }
        public string? Email { get; set; }
        public string? Telephone { get; set; }
        public bool Actif { get; set; } = true;
        public string? Note { get; set; }

        public int? UserId { get; set; }

        // Had l-attribut huwa li ay-hll l-moshkil dyal Swagger o React
        [JsonIgnore]
        public User? User { get; set; }
    }
}
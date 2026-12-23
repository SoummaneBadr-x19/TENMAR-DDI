using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace ProjetApi.Models
{
    public class Project
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }

        [JsonPropertyName("codeProjet")]
        public string? CodeProjet { get; set; }

        [JsonPropertyName("nom")]
        public string? Nom { get; set; }

        [JsonPropertyName("description")]
        public string? Description { get; set; }

        [JsonPropertyName("ideaId")]
        public int? IdeaId { get; set; }

        //[ForeignKey("IdeaId")]
        //[JsonPropertyName("idea")]
        //public virtual Idea Idea { get; set; }

        [JsonPropertyName("requesterId")]
        public string? RequesterId { get; set; } // Gardé en string pour accepter les lettres

        [JsonPropertyName("dateDebutPrevue")]
        public DateTime? DateDebutPrevue { get; set; }

        [JsonPropertyName("dateFinPrevue")]
        public DateTime? DateFinPrevue { get; set; }

        [JsonPropertyName("dateDebutReelle")]
        public DateTime? DateDebutReelle { get; set; }

        [JsonPropertyName("dateFinReelle")]
        public DateTime? DateFinReelle { get; set; }

        [JsonPropertyName("statut")]
        public string? Statut { get; set; }

        [JsonPropertyName("priorite")]
        public int Priorite { get; set; }
    }
}

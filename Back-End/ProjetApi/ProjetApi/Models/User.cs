using System.Collections.Generic;

namespace ProjetApi.Models
{
    public class User
    {
        public int Id { get; set; }
        public string? Nom { get; set; }
        public string? Email { get; set; }
        public string? MotDePasse { get; set; }
        public string? Role { get; set; }

        [System.Text.Json.Serialization.JsonIgnore]
        public Requester? Requester { get; set; }

        public ICollection<Idea>? Ideas { get; set; }
    }
}
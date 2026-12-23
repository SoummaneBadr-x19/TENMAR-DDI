namespace ProjetApi.Models
{
    public class Resource
    {
        public int Id { get; set; }
        public string? Nom { get; set; }
        public string? Fonction { get; set; }
        public string? Email { get; set; }
        public bool Actif { get; set; } = true; // Fix: booléen machi string
    }
}
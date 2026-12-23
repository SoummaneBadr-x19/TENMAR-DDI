namespace ProjetApi.Models
{
    public class Idea
    {
        public int Id { get; set; }
        public string Titre { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Categorie { get; set; } = string.Empty;
        public string Benefice { get; set; } = string.Empty;
        public string Effort { get; set; } = string.Empty;
        public string Priorite { get; set; } = string.Empty;
        public string Statut { get; set; } = "Nouvelle";
        public DateTime Date { get; set; } = DateTime.Now;
        public string? RequesterId { get; set; }
    }
}
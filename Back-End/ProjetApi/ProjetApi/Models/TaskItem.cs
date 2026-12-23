using System;
using ProjetApi.Models;

namespace ProjetApi.Models
{
    public class TaskItem
    {
        public int Id { get; set; }

        public int ProjectId { get; set; }
        public int ResourceId { get; set; }

        public string? Titre { get; set; }
        public string? Description { get; set; }

        public DateTime? DateDebutPrevue { get; set; }
        public DateTime? DateFinPrevue { get; set; }

        public DateTime? DateDebutReelle { get; set; }
        public DateTime? DateFinReelle { get; set; }

        public int ChargePrevue { get; set; }
        public int ChargeReelle { get; set; }

        public int Avancement { get; set; }

        public string? Statut { get; set; }
    }
}
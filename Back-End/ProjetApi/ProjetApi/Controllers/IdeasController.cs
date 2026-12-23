using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProjetApi.Data;
using ProjetApi.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProjetApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class IdeasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public IdeasController(AppDbContext context)
        {
            _context = context;
        }

        // 1. Jib ga3 l-idées (Hadi hiya li khdamna biha f Projects.jsx)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Idea>>> GetAll()
        {
            var ideas = await _context.Ideas.ToListAsync();
            return Ok(ideas);
        }

        // 2. Créer une nouvelle idée
        [HttpPost]
        public async Task<ActionResult<Idea>> Create(Idea idea)
        {
            if (idea.Date == default) idea.Date = DateTime.Now;

            _context.Ideas.Add(idea);
            await _context.SaveChangesAsync();
            return Ok(idea);
        }

        // 3. Transformer une idée en Projet (Mappage)
        [HttpPost("transform/{id}")]
        public async Task<IActionResult> TransformToProject(int id)
        {
            var idea = await _context.Ideas.FindAsync(id);
            if (idea == null) return NotFound("Idée non trouvée");

            // Mapping dyal Priorité (String -> Int) kif knty dayr
            int prioriteId = idea.Priorite switch
            {
                "Low" => 1,
                "Medium" => 2,
                "High" => 3,
                _ => 1 // par défaut
            };

            var project = new Project
            {
                Nom = idea.Titre,
                Description = idea.Description,
                IdeaId = idea.Id,
                RequesterId = idea.RequesterId,
                Statut = "Nouveau",
                Priorite = prioriteId,
                CodeProjet = $"PRJ-{new Random().Next(100, 999)}" // Génération simple du code
            };

            _context.Projects.Add(project);

            // Mise à jour du statut de l'idée
            idea.Statut = "Transformé en projet";

            await _context.SaveChangesAsync();
            return Ok(project);
        }

        // 4. Modifier une idée (Put)
        [HttpPut("{id}")]
        public async Task<IActionResult> PutIdea(int id, Idea idea)
        {
            if (id != idea.Id) return BadRequest("L'ID ne correspond pas");

            _context.Entry(idea).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Ideas.Any(e => e.Id == id)) return NotFound();
                else throw;
            }

            return NoContent();
        }

        // 5. Supprimer une idée
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteIdea(int id)
        {
            var idea = await _context.Ideas.FindAsync(id);
            if (idea == null) return NotFound();

            _context.Ideas.Remove(idea);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProjetApi.Data;
using ProjetApi.Models;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ProjetApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProjectsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Projects
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Project>>> GetProjects()
        {
            return await _context.Projects.ToListAsync();
        }

        // POST: api/Projects
        [HttpPost]
        public async Task<ActionResult<Project>> PostProject([FromBody] Project project)
        {
            if (project == null)
            {
                return BadRequest("Les données du projet sont vides.");
            }

            if (string.IsNullOrEmpty(project.CodeProjet))
            {
                return BadRequest("Le Code Projet est obligatoire.");
            }

            try
            {
                // Vérifier si le CodeProjet existe déjà pour éviter les doublons
                var exists = await _context.Projects.AnyAsync(p => p.CodeProjet == project.CodeProjet);
                if (exists)
                {
                    return BadRequest("Ce Code Projet existe déjà.");
                }

                _context.Projects.Add(project);
                await _context.SaveChangesAsync();

                return Ok(project);
            }
            catch (Exception ex)
            {
                // Renvoie l'erreur interne pour t'aider au débogage
                return BadRequest($"Erreur lors de la création : {ex.Message} {ex.InnerException?.Message}");
            }
        }
        // PUT: api/Projects/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProject(int id, [FromBody] Project project)
        {
            if (id != project.Id) // Id dyal l-URL khassou ikon bhal Id dyal l-body
            {
                return BadRequest("L'ID du projet ne correspond pas.");
            }

            _context.Entry(project).State = Microsoft.EntityFrameworkCore.EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (Microsoft.EntityFrameworkCore.DbUpdateConcurrencyException)
            {
                if (!_context.Projects.Any(e => e.Id == id))
                {
                    return NotFound("Projet non trouvé.");
                }
                else
                {
                    throw;
                }
            }

            return NoContent(); // Success mais ma-tayerje3 walou
        }

        // DELETE: api/Projects/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProject(int id)
        {
            var project = await _context.Projects.FindAsync(id);
            if (project == null)
            {
                return NotFound();
            }

            _context.Projects.Remove(project);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
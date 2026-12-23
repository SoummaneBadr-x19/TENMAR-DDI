using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProjetApi.Data;
using ProjetApi.Models; // T'akked men smiya dyal namespace dyal l-Models dyalk

namespace ProjetApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ResourcesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ResourcesController(AppDbContext context)
        {
            _context = context;
        }

        // 1. GET ALL: Jib ga3 l-resources
        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetResources()
        {
            // Select hna doroori bach l-ID i-wsal l-React b smiya sghira 'id'
            var resources = await _context.Resources
                .Select(r => new
                {
                    id = r.Id,
                    nom = r.Nom,
                    fonction = r.Fonction,
                    email = r.Email,
                    actif = r.Actif
                })
                .ToListAsync();

            return Ok(resources);
        }

        // 2. GET BY ID
        [HttpGet("{id}")]
        public async Task<ActionResult<object>> GetResource(int id)
        {
            var resource = await _context.Resources
                .Select(r => new { id = r.Id, nom = r.Nom, fonction = r.Fonction, email = r.Email, actif = r.Actif })
                .FirstOrDefaultAsync(r => r.id == id);

            if (resource == null) return NotFound();
            return Ok(resource);
        }

        // 3. POST: Créer resource jdida
        [HttpPost]
        public async Task<ActionResult<object>> PostResource(Resource resource)
        {
            _context.Resources.Add(resource);
            await _context.SaveChangesAsync();

            // Kansiftou l-objet jdid m3a l-ID dyalo bach React i-zedo f l-table automatique
            return CreatedAtAction(nameof(GetResource), new { id = resource.Id }, new
            {
                id = resource.Id,
                nom = resource.Nom,
                fonction = resource.Fonction,
                email = resource.Email,
                actif = resource.Actif
            });
        }

        // 4. PUT: Modifier resource
        [HttpPut("{id}")]
        public async Task<IActionResult> PutResource(int id, Resource resource)
        {
            if (id != resource.Id) return BadRequest();

            _context.Entry(resource).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Resources.Any(e => e.Id == id)) return NotFound();
                else throw;
            }

            return NoContent();
        }

        // 5. DELETE: Mse7 resource
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteResource(int id)
        {
            var resource = await _context.Resources.FindAsync(id);
            if (resource == null)
            {
                return NotFound();
            }

            _context.Resources.Remove(resource);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
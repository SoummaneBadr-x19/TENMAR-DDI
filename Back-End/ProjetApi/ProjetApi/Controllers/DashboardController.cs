using Microsoft.AspNetCore.Mvc;
using ProjetApi.Data;
using Microsoft.EntityFrameworkCore;

namespace ProjetApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DashboardController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Dashboard
        [HttpGet]
        public IActionResult GetDashboard()
        {
            var now = DateTime.Now;

            // 1. GLOBAL COUNTS (Dakchi li ghadi i-ban f l-foq)
            var counts = new
            {
                totalIdeas = _context.Ideas.Count(),
                totalProjects = _context.Projects.Count(),
                totalRequesters = _context.Requesters.Count(),
                totalTasks = _context.Tasks.Count()
            };

            // 2. TASKS STATUS (Bach n-rasmo l-BarChart)
            var tasksState = new
            {
                Terminé = _context.Tasks.Count(t => t.Statut == "Terminé"),
                EnCours = _context.Tasks.Count(t => t.Statut == "En cours"),
                Retard = _context.Tasks.Count(t => t.DateFinPrevue < now && t.Statut != "Terminé")
            };

            // 3. DELAYED TASKS (L-liste dyal l-machakil)
            var delayedTasks = _context.Tasks
                .Where(t => t.DateFinPrevue < now && t.Statut != "Terminé")
                .Select(t => new
                {
                    id = t.Id,
                    titre = t.Titre,
                    projectId = t.ProjectId,
                    dateFinPrevue = t.DateFinPrevue
                })
                .ToList();

            // 4. RECENT PROJECTS (Ila bghiti t-affichihom f l-mustaqbal)
            var recentProjects = _context.Projects
                .OrderByDescending(p => p.Id)
                .Take(5)
                .Select(p => new
                {
                    id = p.Id,
                    nom = p.Nom,
                    statut = p.Statut
                })
                .ToList();

            // L-output l-niha'i
            return Ok(new
            {
                counts = counts,
                tasks = tasksState, // Had "tasks" hiya li m-stakhdma f l-charts f React
                delayedTasks = delayedTasks,
                recentProjects = recentProjects
            });
        }
    }
}
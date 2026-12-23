using Microsoft.AspNetCore.Mvc;
using ProjetApi.Data;
using ProjetApi.Models;

namespace ProjetApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")] // L'URL de base est /api/users
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult Get() => Ok(_context.Users.ToList());

        [HttpPost]
        public IActionResult Post(User user)
        {
            _context.Users.Add(user);
            _context.SaveChanges();
            return Ok(user);
        }
        // POST: api/users/login
        [HttpPost("login")]
        public IActionResult Login([FromBody] User loginData)
        {
            // 1. Chercher l'utilisateur dans la base de données
            var foundUser = _context.Users.FirstOrDefault(u =>
                u.Email == loginData.Email && u.MotDePasse == loginData.MotDePasse);

            // 2. Si non trouvé
            if (foundUser == null)
            {
                return Unauthorized(new { message = "Email ou mot de passe incorrect" });
            }

            // 3. Renvoi des données sans conflit de nom
            return Ok(new
            {
                status = "Success",
                userId = foundUser.Id,
                userLogin = foundUser.Nom
            });
        }
    }
}
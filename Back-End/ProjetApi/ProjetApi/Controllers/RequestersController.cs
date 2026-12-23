using Microsoft.AspNetCore.Mvc;
using ProjetApi.Data;
using ProjetApi.Models;
using System;
using System.Linq;

namespace ProjetApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RequestersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RequestersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(_context.Requesters.ToList());
        }
        
        [HttpPost]
        public IActionResult Post([FromBody] Requester requester)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                _context.Requesters.Add(requester);
                _context.SaveChanges();
                return Ok(requester);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Database Error: {ex.Message}");
            }
        }

        [HttpDelete("{id}")]
        public IActionResult Delete([FromRoute] string id)
        {
            var r = _context.Requesters.Find(id);
            if (r == null) return NotFound();

            _context.Requesters.Remove(r);
            _context.SaveChanges();
            return Ok(new { message = "Supprimé!" });
        }
    }
}
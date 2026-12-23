using Microsoft.EntityFrameworkCore;
using ProjetApi.Models;

namespace ProjetApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Requester> Requesters { get; set; }
        public DbSet<Idea> Ideas { get; set; }
        public DbSet<Project> Projects { get; set; }
        public DbSet<Resource> Resources { get; set; }
        public DbSet<TaskItem> Tasks { get; set; }
    }
}
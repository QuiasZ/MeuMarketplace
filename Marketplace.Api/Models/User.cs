using System.ComponentModel.DataAnnotations;

namespace Marketplace.Api.Models
{
    public class User
    {
        public int Id { get; set; }
        
        [Required, MaxLength(100)]
        public string Name { get; set; } = string.Empty;
        
        [Required, EmailAddress, MaxLength(150)]
        public string Email { get; set; } = string.Empty;
        
        [Required]
        public string PasswordHash { get; set; } = string.Empty;
        
        public UserRole Role { get; set; } = UserRole.Buyer;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Propriedade de navegação para os produtos que este usuário vende (se for Seller)
        public ICollection<Product> Products { get; set; } = new List<Product>();
    }
}
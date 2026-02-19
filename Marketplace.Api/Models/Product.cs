using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Marketplace.Api.Models
{
    public class Product
    {
        public int Id { get; set; }
        
        [Required, MaxLength(200)]
        public string Title { get; set; } = string.Empty;
        
        public string Description { get; set; } = string.Empty;
        
        public decimal Price { get; set; }
        
        public int StockQuantity { get; set; }
        
        public string ImageUrl { get; set; } = string.Empty;

        // Chaves Estrangeiras
        public int SellerId { get; set; }
        public User? Seller { get; set; }

        public int CategoryId { get; set; }
        public Category? Category { get; set; }
    }
}
using System.ComponentModel.DataAnnotations;

namespace Marketplace.Api.DTOs
{
    public class CreateProductDto
    {
        [Required, MaxLength(200)]
        public string Title { get; set; } = string.Empty;
        
        public string Description { get; set; } = string.Empty;
        
        [Required, Range(0.01, 100000)]
        public decimal Price { get; set; }
        
        public int StockQuantity { get; set; }
        
        public string ImageUrl { get; set; } = string.Empty;
    }
}
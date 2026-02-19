namespace Marketplace.Api.Models
{
    public class OrderItem
    {
        public int Id { get; set; }
        
        public int OrderId { get; set; }
        public Order? Order { get; set; }
        
        public int ProductId { get; set; }
        public Product? Product { get; set; }
        
        public int Quantity { get; set; }
        
        // Preço unitário no momento da compra
        public decimal UnitPrice { get; set; } 
    }
}
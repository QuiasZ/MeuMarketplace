namespace Marketplace.Api.Models
{
    public class Order
    {
        public int Id { get; set; }
        
        public int BuyerId { get; set; }
        public User? Buyer { get; set; }
        
        public DateTime OrderDate { get; set; } = DateTime.UtcNow;
        
        public decimal TotalAmount { get; set; }
        
        public OrderStatus Status { get; set; } = OrderStatus.Pending;

        public ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
    }
}
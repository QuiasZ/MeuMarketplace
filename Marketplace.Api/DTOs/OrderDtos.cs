using System.ComponentModel.DataAnnotations;

namespace Marketplace.Api.DTOs
{
    public class CreateOrderDto
    {
        [Required]
        public List<OrderItemDto> Items { get; set; } = new List<OrderItemDto>();
    }

    public class OrderItemDto
    {
        [Required]
        public int ProductId { get; set; }
        
        [Required, Range(1, 1000)]
        public int Quantity { get; set; }
    }
}
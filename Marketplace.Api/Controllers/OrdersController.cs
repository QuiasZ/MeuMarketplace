using System.Security.Claims;
using Marketplace.Api.Data;
using Marketplace.Api.DTOs;
using Marketplace.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Marketplace.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize] // Qualquer usuário logado pode comprar (Buyer ou Seller)
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public OrdersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> CreateOrder([FromBody] CreateOrderDto request)
        {
            // Pega o ID do comprador logado através do Token
            var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(userIdString, out int buyerId)) 
                return Unauthorized(new { message = "Usuário inválido." });

            if (request.Items == null || !request.Items.Any())
                return BadRequest(new { message = "O carrinho está vazio." });

            var order = new Order
            {
                BuyerId = buyerId,
                OrderDate = DateTime.UtcNow,
                Status = OrderStatus.Pending,
                TotalAmount = 0
            };

            // Processa cada item do carrinho
            foreach (var itemDto in request.Items)
            {
                var product = await _context.Products.FindAsync(itemDto.ProductId);
                if (product == null) continue;

                // Verifica se tem estoque suficiente (opcional para o portfólio, mas é um bônus)
                if (product.StockQuantity < itemDto.Quantity)
                    return BadRequest(new { message = $"Estoque insuficiente para o produto {product.Title}." });

                // Deduz do estoque
                product.StockQuantity -= itemDto.Quantity;

                // Cria o item do pedido usando o preço oficial do banco
                var orderItem = new OrderItem
                {
                    ProductId = product.Id,
                    Quantity = itemDto.Quantity,
                    UnitPrice = product.Price 
                };

                order.OrderItems.Add(orderItem);
                
                // Vai somando o valor total
                order.TotalAmount += (product.Price * itemDto.Quantity);
            }

            if (!order.OrderItems.Any())
                return BadRequest(new { message = "Nenhum produto válido encontrado." });

            // Salva tudo no banco de dados
            _context.Orders.Add(order);
            await _context.SaveChangesAsync();

            return Ok(new { 
                message = "Pedido realizado com sucesso!", 
                orderId = order.Id,
                total = order.TotalAmount 
            });
        }
    }
}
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
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProductsController(AppDbContext context)
        {
            _context = context;
        }

        // Rota PÚBLICA: Qualquer um pode ver os produtos
        [HttpGet]
        public async Task<IActionResult> GetProducts()
        {
            var products = await _context.Products
                .Include(p => p.Seller) // Traz os dados do vendedor junto
                .Include(p => p.Category)
                .Select(p => new {
                    p.Id,
                    p.Title,
                    p.Price,
                    p.ImageUrl,
                    SellerName = p.Seller!.Name,
                    CategoryName = p.Category!.Name
                })
                .ToListAsync();

            return Ok(products);
        }

        // Rota PRIVADA: Apenas Vendedores logados podem cadastrar
        [HttpPost]
        [Authorize(Roles = "Seller")] 
        public async Task<IActionResult> CreateProduct([FromBody] CreateProductDto request)
        {
            // Extrai o ID do usuário diretamente do Token JWT validado
            var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(userIdString, out int sellerId)) 
                return Unauthorized(new { message = "Usuário inválido." });

            // Truque rápido: Cria uma categoria "Geral" se o banco não tiver nenhuma, 
            // só para não dar erro de chave estrangeira no nosso teste.
            var category = await _context.Categories.FirstOrDefaultAsync();
            if (category == null)
            {
                category = new Category { Name = "Geral", Description = "Categoria Padrão" };
                _context.Categories.Add(category);
                await _context.SaveChangesAsync(); // Salva a categoria primeiro
            }

            // Monta o produto vinculando o Vendedor e a Categoria automaticamente
            var product = new Product
            {
                Title = request.Title,
                Description = request.Description,
                Price = request.Price,
                StockQuantity = request.StockQuantity,
                ImageUrl = request.ImageUrl,
                CategoryId = category.Id,
                SellerId = sellerId 
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Produto cadastrado com sucesso!", productId = product.Id });
        }
    }
}
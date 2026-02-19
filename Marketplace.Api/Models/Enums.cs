namespace Marketplace.Api.Models
{
    public enum UserRole
    {
        Buyer,
        Seller,
        Admin
    }

    public enum OrderStatus
    {
        Pending,
        Paid,
        Shipped,
        Canceled
    }
}
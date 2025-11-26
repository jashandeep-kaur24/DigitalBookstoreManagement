using DigitalBookStore.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

[ApiController]
[Route("api/[controller]")]
public class OrderController : ControllerBase
{
    private readonly IOrderService _orderService;
    private readonly IUserService _userService;
    private readonly ICartService _cartService;


    public OrderController(IOrderService orderService, IUserService userService , ICartService cartService  )
    {
        _orderService = orderService;
        _userService = userService;
        _cartService = cartService;
    }

    //[Authorize(Roles = "admin")]
    //private int GetCurrentUserId()
    //{
    //    var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
    //    if (userIdClaim == null)
    //    {
    //        throw new UnauthorizedAccessException("User is not authenticated.");
    //    }
    //    return int.Parse(userIdClaim);
    //}

    [HttpPost]
    public async Task<IActionResult> PlaceOrder()
    {
        try
        {
            var userId = _userService.GetCurrentUserId(User);
            var order = await _orderService.PlaceOrderFromCartAsync(userId);
            if (order == null)
            {
                return BadRequest("Failed to place order. Cart may be empty or stock is insufficient.");
            }

            // Clear the cart after successful order
            await _cartService.ClearCart(userId);

            return Ok(order);
        }
        catch (Exception ex)
        {
            return BadRequest($"Error placing order: {ex.Message}");
        }
    }
    // [Authorize(Roles = "Admin")]
    [HttpGet("all")]
    public async Task<IActionResult> GetAllOrders()
    {
        var orders = await _orderService.GetAllOrdersAsync();
        return Ok(orders);
    }


    [HttpGet("user/{userId}")]
    public async Task<IActionResult> GetUserOrders(int userId)
    {
        var currentUserId = _userService.GetCurrentUserId(User);
        if (currentUserId != userId)
        {
            return Forbid("You do not have permission to view these orders.");
        }
        var orders = await _orderService.GetUserOrdersAsync(userId);
        return Ok(orders);
    }

    [HttpGet("{orderId}")]
    public async Task<IActionResult> GetOrderDetails(int orderId)
    {
        var order = await _orderService.GetOrderDetailsAsync(orderId);
        if (order == null)
        {
            return NotFound("Order not found.");
        }
        return Ok(order);
    }

    [Authorize(Roles = "admin")]
    [HttpPut("status/{orderId}")]
    public async Task<IActionResult> UpdateOrderStatus(int orderId, [FromBody] string status)
    {
        var updatedOrder = await _orderService.UpdateOrderStatusAsync(orderId, status);
        if (updatedOrder == null)
        {
            return NotFound("Order not found.");
        }
        return Ok(updatedOrder);
    }

    [HttpPost("cancel/{orderId}")]
    public async Task<IActionResult> CancelOrder(int orderId)
    {
        var userId = _userService.GetCurrentUserId(User); 
        var cancelledOrder = await _orderService.CancelOrderAsync(orderId, userId);
        if (cancelledOrder == null)
        {
            return BadRequest("Could not cancel order. It may not exist, belong to another user, or has already been shipped.");
        }
        return Ok(cancelledOrder);
    }
}
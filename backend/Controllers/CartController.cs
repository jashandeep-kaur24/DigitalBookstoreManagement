using DigitalBookStore.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DigitalBookStore.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CartController : ControllerBase
    {
        private readonly ICartService _cartService;
        private readonly IUserService _userService;
        public CartController(ICartService cartService, IUserService userService)
        {
            _cartService = cartService;
            _userService = userService;
        }

        // GET api/cart/{userId}
        [HttpGet]
        public async Task<IActionResult> GetCart()
        {
            var userId = _userService.GetCurrentUserId(User);
            var cart = await _cartService.GetUserCart(userId);
            if (cart == null)
            {
                return NotFound("Cart not found.");
            }
            return Ok(cart);
        }


        [HttpPost("add")]
        public async Task<IActionResult> AddToCart(int bookId, int quantity = 1)
        {
            var userId = _userService.GetCurrentUserId(User);
            var success = await _cartService.AddToCart(userId, bookId, quantity);
            if (!success)
            {
                return BadRequest("Failed to add item to cart.");
            }
            return Ok("Item added to cart successfully.");
        }

        [HttpPut("update")]
        public async Task<IActionResult> UpdateCartItem(int userId, int bookId, int quantity)
        {
            var success = await _cartService.UpdateCartItemQuantity(userId, bookId, quantity);
            if (!success)
            {
                return NotFound("Cart item not found or update failed.");
            }
            return Ok("Cart item quantity updated successfully.");
        }

        [HttpDelete("remove")]
        public async Task<IActionResult> RemoveFromCart(int bookId)
        {
            var userId = _userService.GetCurrentUserId(User);
            var success = await _cartService.RemoveFromCart(userId, bookId);
            if (!success)
            {
                return NotFound("Cart item not found or removal failed.");
            }
            return Ok("Item removed from cart successfully.");
        }

        [HttpDelete("clear")]
        public async Task<IActionResult> ClearCart()
        {
            var userId = _userService.GetCurrentUserId(User);
            var success = await _cartService.ClearCart(userId);
            if (!success)
            {
                return BadRequest("Failed to clear cart.");
            }
            return Ok("Cart cleared successfully.");
        }
    }
}

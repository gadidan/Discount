using DiscountWebApi.Repositories;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DiscountWebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DiscountController : ControllerBase
    {
        private readonly IStudentDataRepository _repository;

        public DiscountController(IStudentDataRepository repository)
        {
            _repository = repository;
        }

        [HttpGet]
        public async Task<IActionResult> GetRemarks([FromQuery] int id = -1)
        {
            var results = await _repository.GetStudentsDataAsync(id);
            return Ok(results);
        }

        [HttpGet("ping")]
        public IActionResult Ping() => Ok("pong");
    }
}

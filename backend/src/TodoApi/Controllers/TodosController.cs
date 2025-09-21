using Microsoft.AspNetCore.Mvc;
using TodoApi.Models;
using TodoApi.Services;

namespace TodoApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodosController : ControllerBase
{
    private readonly ITodoService _service;
    private readonly ILogger<TodosController> _logger;

    public TodosController(ITodoService service, ILogger<TodosController> logger)
    {
        _service = service;
        _logger = logger;
    }

    [HttpGet]
    public ActionResult<IEnumerable<TodoItem>> Get() => Ok(_service.GetAll());

    public record CreateTodoDto(string Title);

    [HttpPost]
    public ActionResult<TodoItem> Post([FromBody] CreateTodoDto dto)
    {
        try
        {
            var item = _service.Add(dto.Title);
            return CreatedAtAction(nameof(Get), new { id = item.Id }, item);
        }
        catch (ArgumentException ex)
        {
            _logger.LogWarning(ex, "Invalid todo create request");
            return BadRequest(ex.Message);
        }
    }

    // [HttpDelete("{id:int}")]
    [HttpDelete("delete/{id:int}")]
    public ActionResult Delete(int id)
    {
        var ok = _service.Delete(id);
        return ok ? NoContent() : NotFound();
    }
}

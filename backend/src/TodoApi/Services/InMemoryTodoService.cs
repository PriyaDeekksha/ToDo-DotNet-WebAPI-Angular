using TodoApi.Models;

namespace TodoApi.Services;

public class InMemoryTodoService : ITodoService
{
    private readonly List<TodoItem> _items = new();
    private int _nextId = 1;
    private readonly object _lock = new();

    public IEnumerable<TodoItem> GetAll()
    {
        lock(_lock)
        {
            return _items.Select(i => i).ToList();
        }
    }

    public TodoItem Add(string title)
    {
        if (string.IsNullOrWhiteSpace(title))
            throw new ArgumentException("Title cannot be empty", nameof(title));

        lock(_lock)
        {
            var item = new TodoItem(_nextId++, title.Trim());
            _items.Add(item);
            return item;
        }
    }

    public bool Delete(int id)
    {
        lock(_lock)
        {
            var item = _items.FirstOrDefault(i => i.Id == id);
            if (item == null) return false;
            _items.Remove(item);
            return true;
        }
    }
}

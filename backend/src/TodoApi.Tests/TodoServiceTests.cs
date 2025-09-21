using System.Linq;
using TodoApi.Services;
using Xunit;

public class TodoServiceTests
{
    [Fact]
    public void Add_and_GetAll_should_work()
    {
        var svc = new InMemoryTodoService();
        var added = svc.Add("test");
        var all = svc.GetAll().ToArray();
        Assert.Single(all);
        Assert.Equal("test", all[0].Title);
        Assert.Equal(added.Id, all[0].Id);
    }

    [Fact]
    public void Delete_nonexistent_returns_false()
    {
        var svc = new InMemoryTodoService();
        var result = svc.Delete(999);
        Assert.False(result);
    }
}

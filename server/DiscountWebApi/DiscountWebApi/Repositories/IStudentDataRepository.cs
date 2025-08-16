using DiscountWebApi.Models;

namespace DiscountWebApi.Repositories
{
    public interface IStudentDataRepository
    {
        Task<IEnumerable<StudentData>> GetStudentsDataAsync(int Id = -1);
    }
}

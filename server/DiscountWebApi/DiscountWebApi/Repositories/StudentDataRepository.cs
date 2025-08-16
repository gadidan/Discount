using DiscountWebApi.Models;
using Microsoft.Data.SqlClient;
using System.Data;
using System.Diagnostics.Metrics;
using System.Net;


namespace DiscountWebApi.Repositories
{
    public class StudentDataRepository : IStudentDataRepository
    {
        private readonly string _connectionString;

        public StudentDataRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("DefaultConnection") ?? throw new ArgumentNullException(nameof(configuration));
        }

        public async Task<IEnumerable<StudentData>> GetStudentsDataAsync(int Id = -1)
        {
            var studentData = new List<StudentData>();
            var ds = new DataSet();
            var dtStudents = new DataTable();

            using (var connection = new SqlConnection(_connectionString))
            using (var command = new SqlCommand("spGetStudentData", connection))
            {
                command.CommandType = CommandType.StoredProcedure;
                command.Parameters.AddWithValue("@Id", Id);

                var adapter = new SqlDataAdapter();
                adapter.SelectCommand = command;
                adapter.Fill(ds);

                dtStudents = ds.Tables[0];
                foreach (DataRow item in dtStudents.Rows)
                {
                    studentData.Add(new StudentData
                    {
                        Id = int.Parse(item["Id"].ToString()),
                        Name = item["Name"].ToString(),
                        Grade = int.Parse(item["Grade"].ToString()),
                        Email = item["Email"].ToString(),
                        DateJoined = DateTime.Parse(item["DateJoined"].ToString()),
                        Address = item["Address"].ToString(),
                        City = item["City"].ToString(),
                        Country = item["Country"].ToString(),
                        ZIP = int.Parse(item["ZIP"].ToString()),
                        Subject = item["Subject"].ToString()
                    });
                }

            }

            return studentData;
        }
    }
}

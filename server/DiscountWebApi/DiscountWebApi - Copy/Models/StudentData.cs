namespace DiscountWebApi.Models
{
    public class StudentData
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int Grade { get; set; }
        public string Email { get; set; }
        public Nullable<System.DateTime> DateJoined { get; set; }
        public string Address { get; set; }
        public string City { get; set; }
        public string Country { get; set; }
        public int ZIP { get; set; }
        public string Subject { get; set; }
    }
}

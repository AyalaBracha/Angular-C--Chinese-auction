namespace Server.Entities
{
    public class Gift
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Donor { get; set; }
        public double Price { get; set; }
        public string Image { get; set; }
        public User? Lucky { get; set; }
    }
}

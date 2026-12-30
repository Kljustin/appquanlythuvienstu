using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.ThongkeGr
{
    public class CThongkenhap
    {
        public string Masach { get; set; } = null!;
        public string Tensach { get; set; } = null!;
        public int Soluong { get; set; }
        public int? Luongton { get; set; }
        public string? Isbn { get; set; }
        public bool Trangthai { get; set; }
        public static CThongkenhap chuyendoi(Sach s)
        {
            if (s == null) return null;
            return new CThongkenhap
            {
                Masach = s.Masach,
                Tensach = s.Tensach,
                Soluong = s.Soluong,
                Luongton = s.Luongton,
                Isbn = s.Isbn,
                Trangthai = s.Trangthai,
            };
        }
    }
}

using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.SachGr
{
    public class CSachHH
    {
        public string Masach { get; set; } = null!;
        public string Tensach { get; set; } = null!;
        public int Soluong { get; set; }
        public string? Biatrc { get; set; }
        public double? Dongia { get; set; }
        public static CSachHH chuyendoi(Sach s)
        {
            if (s == null) return null;
            return new CSachHH
            {
                Masach = s.Masach,
                Tensach = s.Tensach,
                Soluong = s.Soluong,
                Biatrc = s.Biatrc,
                Dongia = s.Dongia,
            };
        }
    }
}

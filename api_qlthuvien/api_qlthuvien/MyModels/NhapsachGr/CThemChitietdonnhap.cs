using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhapsachGr
{
    public class CThemChitietdonnhap
    {
        public string Manhap { get; set; } = null!;
        public string Masach { get; set; } = null!;
        public int Soluong { get; set; }
        public double Tongtien { get; set; }
        public static Chitietdonnhap chuyendoi(CThemChitietdonnhap them)
        {
            if (them == null) return null;
            return new Chitietdonnhap
            {
                Manhap = them.Manhap,
                Masach = them.Masach,
                Soluong = them.Soluong,
                Tongtien = them.Tongtien
            };
        }
    }
}

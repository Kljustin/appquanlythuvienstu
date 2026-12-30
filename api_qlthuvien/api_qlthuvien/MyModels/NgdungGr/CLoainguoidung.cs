using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NgdungGr
{
    public class CLoainguoidung
    {
        public string Maloai { get; set; } = null!;
        public string Tenloai { get; set; } = null!;
        public int Sosachtoida { get; set; }
        public string? Ghichu { get; set; }
        public static CLoainguoidung chuyendoi(Loainguoidung n)
        {
            if (n == null) return null;
            return new CLoainguoidung
            {
                Maloai = n.Maloai,
                Tenloai = n.Tenloai,
                Sosachtoida = n.Sosachtoida,
                Ghichu = n.Ghichu
            };
        }
    }
}

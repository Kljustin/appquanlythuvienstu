using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.HotroGr
{
    public class CHotro
    {
        public string Maht { get; set; } = null!;
        public string? Tieude { get; set; }
        public string Noidung { get; set; } = null!;
        public string? Traloi { get; set; }
        public string? Ghichu { get; set; }
        public bool Tinhtrang { get; set; }
        public string Mand { get; set; } = null!;
        public static CHotro chuyendoi(Hotro h)
        {
            if (h == null) return null;
            return new CHotro
            {
                Maht = h.Maht,
                Tieude = h.Tieude,
                Noidung = h.Noidung,
                Traloi = h.Traloi,
                Ghichu = h.Ghichu,
                Tinhtrang = h.Tinhtrang,
                Mand = h.Mand,
            };
        }
    }
}

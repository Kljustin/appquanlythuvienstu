using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.BansachGr
{
    public class CBansach
    {
        public string Maban { get; set; } = null!;
        public DateTime Ngayban { get; set; }
        public double Thanhtien { get; set; }
        public string Mapttt { get; set; } = null!;
        public string Tenpttt { get; set; } = null!;
        public bool Trthaitt { get; set; }
        public string? Ghichu { get; set; }
        public static CBansach chuyendoi(Bansach b)
        {
            if (b == null) return null;
            CBansach c = new CBansach
            {
                Maban = b.Maban,
                Ngayban = b.Ngayban,
                Thanhtien = b.Thanhtien,
                Mapttt = b.Mapttt,
                Trthaitt = b.Trthaitt,
                Ghichu = b.Ghichu,
            };
            QLThuvienContext db = new QLThuvienContext();
            Phuongthucthanhtoan p = db.Phuongthucthanhtoans.Find(c.Mapttt);
            c.Tenpttt = p.Tenpttt;
            return c;
        }
    }
}

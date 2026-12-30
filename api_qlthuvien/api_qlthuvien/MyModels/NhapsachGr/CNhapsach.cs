using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhapsachGr
{
    public class CNhapsach
    {
        public string Manhap { get; set; } = null!;
        public DateTime Ngaynhap { get; set; }
        public double Thanhtien { get; set; }
        public string? Ghichu { get; set; }
        public string Mancc { get; set; } = null!;
        public string Tenncc { get; set; } = null!;
        public static CNhapsach chuyendoi(Nhapsach n)
        {
            if (n != null)
            {
                CNhapsach ns = new CNhapsach
                {
                    Manhap = n.Manhap,
                    Ngaynhap = n.Ngaynhap,
                    Thanhtien = n.Thanhtien,
                    Ghichu = n.Ghichu,
                    Mancc = n.Mancc,
                };
                QLThuvienContext db = new QLThuvienContext();
                Nhacungcap ncc = db.Nhacungcaps.Find(ns.Mancc);
                ns.Tenncc = ncc.Tenncc;
                return ns;
            }
            return null;
        }
    }
}

using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhapsachGr
{
    public class CThemNhapsach
    {
        public string? Ghichu { get; set; }
        public string Mancc { get; set; } = null!;
        public static Nhapsach chuyendoi(CThemNhapsach nthem)
        {
            if (nthem == null) return null;
            Nhapsach n = new Nhapsach();
            n.Ngaynhap = DateTime.Now;
            n.Thanhtien = 0;
            n.Ghichu = nthem.Ghichu;
            n.Mancc = nthem.Mancc;
            QLThuvienContext db = new QLThuvienContext();
            int count = 1;
            string ma = "n" + count;
            bool flag = false;
            do
            {
                if (db.Nhapsaches.Find(ma) == null)
                {
                    n.Manhap = ma;
                    flag = true;
                }
                else
                {
                    count++;
                    ma = "n" + count;
                }
            } while (flag == false);
            return n;
        }
    }
}

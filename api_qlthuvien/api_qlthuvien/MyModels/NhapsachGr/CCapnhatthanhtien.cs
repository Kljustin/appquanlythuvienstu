using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhapsachGr
{
    public class CCapnhatthanhtien
    {
        public static void Capnhat(string ma)
        {
            QLThuvienContext db = new QLThuvienContext();
            Nhapsach n = db.Nhapsaches.Find(ma);
            if (n == null) return;
            List<Chitietdonnhap> ds = db.Chitietdonnhaps.Where(t => t.Manhap == ma).ToList();
            double thanhtien = 0;
            foreach (Chitietdonnhap ch in ds)
            {
                thanhtien += ch.Tongtien;
            }
            n.Thanhtien = thanhtien;
            db.SaveChanges();
            return;
        }
    }
}

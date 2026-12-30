using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.BansachGr
{
    public class CCapnhatthanhtien
    {
        public static void Capnhat(string ma)
        {
            QLThuvienContext db = new QLThuvienContext();
            Bansach n = db.Bansaches.Find(ma);
            if (n == null) return;
            List<Chitietban> ds = db.Chitietbans.Where(t => t.Maban == ma).ToList();
            double thanhtien = 0;
            foreach (Chitietban ch in ds)
            {
                thanhtien += ch.Tongtien;
            }
            n.Thanhtien = thanhtien;
            db.SaveChanges();
            return;
        }
    }
}

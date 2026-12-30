using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhacungcapGr
{
    public class CCapnhatkinhphi
    {
        public static void Capnhat(string ma)
        {
            QLThuvienContext db = new QLThuvienContext();
            List<Nhapsach> n = db.Nhapsaches.Where(t=>t.Mancc == ma).ToList();
            if (n == null) return;
            double kinhphi = 0;
            foreach(Nhapsach ch in n)
            {
                kinhphi += ch.Thanhtien;
            }
            Nhacungcap ncc = db.Nhacungcaps.Find(ma);
            ncc.Kinhphi = kinhphi;
            db.SaveChanges();
            return;
        }
    }
}

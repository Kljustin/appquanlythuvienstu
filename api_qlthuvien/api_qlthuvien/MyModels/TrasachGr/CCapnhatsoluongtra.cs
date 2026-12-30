using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.TrasachGr
{
    public class CCapnhatsoluongtra
    {
        public static void Capnhatsoluongdontra(string matra)
        {
            QLThuvienContext db = new QLThuvienContext();
            Trasach ts = db.Trasaches.Find(matra);
            List<Chitiettra> ct = db.Chitiettras.Where(t => t.Matra == matra).ToList();
            int sl = 0;
            foreach(Chitiettra c in ct){
                sl += c.Soluong;
            }
            ts.Soluong = sl;
            db.SaveChanges();
        }
        public static void Capnhatsoluongdontratruyendb(QLThuvienContext db, string matra)
        {
            Trasach ts = db.Trasaches.Find(matra);
            List<Chitiettra> ct = db.Chitiettras.Where(t => t.Matra == matra).ToList();
            int sl = 0;
            foreach (Chitiettra c in ct)
            {
                sl += c.Soluong;
            }
            ts.Soluong = sl;
            db.SaveChanges();
            return;
        }
    }
}

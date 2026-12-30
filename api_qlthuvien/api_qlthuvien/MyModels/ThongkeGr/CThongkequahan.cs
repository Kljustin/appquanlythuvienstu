using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.ThongkeGr
{
    public class CThongkequahan
    {
        public string Mamuon { get; set; } = null!;
        public string Masach { get; set; } = null!;
        public string Tennd { get; set; } = null!;
        public string Tensach { get; set; } = null!;
        public int Soluong { get; set; }
        public DateTime Ngaytra { get; set; }
        public bool Trangthai { get; set; }
        public bool Trangthaitra { get; set; }
        public static CThongkequahan chuyendoi(Chitietmuon ctm)
        {
            if (ctm == null) return null;
            CThongkequahan ctqh = new CThongkequahan();
            ctqh.Mamuon = ctm.Mamuon;
            ctqh.Masach = ctm.Masach;
            ctqh.Ngaytra = ctm.Ngaytra;
            ctqh.Soluong = ctm.Soluong;
            ctqh.Trangthai = ctm.Trangthai;
            ctqh.Trangthaitra = ctm.Trangthaitra;
            QLThuvienContext db = new QLThuvienContext();
            if (ctm.Ngaytra.Date < DateTime.Now.Date)
            {
                Chitietmuon ctmuon = db.Chitietmuons.Where(t => t.Mamuon == ctm.Mamuon &&
                t.Masach == ctm.Masach).FirstOrDefault();
                ctmuon.Trangthaitra = false;
                Chitiettra cttr = db.Chitiettras.Where(t => t.Matra == ctm.Mamuon &&
                t.Masach == ctm.Masach).FirstOrDefault();
                cttr.Trangthaitra = false;
                ctqh.Trangthaitra = false;
                db.SaveChanges();
            }
            Muonsach m = db.Muonsaches.Find(ctm.Mamuon);
            Nguoidung nd = db.Nguoidungs.Find(m.Mand);
            Sach s = db.Saches.Find(ctm.Masach);
            ctqh.Tennd = nd.Tennd;
            ctqh.Tensach = s.Tensach;
            return ctqh;
        }
    }
}

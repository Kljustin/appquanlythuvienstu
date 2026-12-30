using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.ThongkeGr
{
    public class CThongkemuon
    {
        public string Tennd { get; set; } = null!;
        public string Tensach { get; set; } = null!;
        public int Soluong { get; set; }
        public DateTime Ngaytra { get; set; }
        public bool Trangthai { get; set; }
        public static CThongkemuon chuyendoi(Chitietmuon ctm)
        {
            if (ctm == null) return null;
            CThongkemuon ctkm = new CThongkemuon();
            ctkm.Soluong = ctm.Soluong;
            ctkm.Ngaytra = ctm.Ngaytra;
            ctkm.Trangthai = ctm.Trangthai;
            QLThuvienContext db = new QLThuvienContext();
            Muonsach m = db.Muonsaches.Find(ctm.Mamuon);
            Nguoidung nd = db.Nguoidungs.Find(m.Mand);
            Sach s = db.Saches.Find(ctm.Masach);
            ctkm.Tennd = nd.Tennd;
            ctkm.Tensach = s.Tensach;
            return ctkm;
        }
    }
}

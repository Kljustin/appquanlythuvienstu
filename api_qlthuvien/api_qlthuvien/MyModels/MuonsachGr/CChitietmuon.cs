using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.MuonsachGr
{
    public class CChitietmuon
    {
        public string Mamuon { get; set; } = null!;
        public string Masach { get; set; } = null!;
        public string Tensach { get; set; }
        public int Soluong { get; set; }
        public DateTime Ngaytra { get; set; }
        public bool Trangthai { get; set; }
        public bool Trangthaitra { get; set; }
        public int Solangiahan { get; set; }
        public static CChitietmuon chuyendoi(Chitietmuon ct)
        {
            if (ct == null) return null;
            CChitietmuon ctm = new CChitietmuon
            {
                Mamuon = ct.Mamuon,
                Masach = ct.Masach,
                Soluong = ct.Soluong,
                Ngaytra = ct.Ngaytra,
                Trangthai = ct.Trangthai,
                Trangthaitra = ct.Trangthaitra,
                Solangiahan = ct.Solangiahan,
            };
            QLThuvienContext db = new QLThuvienContext();
            Sach s = db.Saches.Find(ct.Masach);
            ctm.Tensach = s.Tensach;
            return ctm;
        }
    }
}

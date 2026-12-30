using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.MuonsachGr
{
    public class CLichsumuon
    {
        public string Mamuon { get; set; } = null!;
        public string Masach { get; set; } = null!;
        public DateTime Ngaymuon
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                Muonsach s = db.Muonsaches.Find(this.Mamuon);
                return s.Ngaymuon;
            }
        }
        public string Ngaymuonview
        {
            get
            {
                return this.Ngaymuon.ToShortDateString();
            }
        }
        public string Tensach
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                Sach s = db.Saches.Find(this.Masach);
                return s == null ? "" : s.Tensach;
            }
        }
        public int Soluong { get; set; }
        public DateTime Ngaytra { get; set; }
        public string Ngaytraview
        {
            get
            {
                return this.Ngaytra != null ? this.Ngaytra.ToShortDateString() : "";
            }
        }
        public bool Trangthai { get; set; }
        public bool Trangthaitra { get; set; }
        public static CLichsumuon chuyendoi(Chitietmuon ctm)
        {
            if (ctm == null) return null;
            return new CLichsumuon
            {
                Mamuon = ctm.Mamuon,
                Masach = ctm.Masach,
                Soluong = ctm.Soluong,
                Ngaytra = ctm.Ngaytra,
                Trangthai = ctm.Trangthai,
                Trangthaitra = ctm.Trangthaitra
            };
        }
    }
}

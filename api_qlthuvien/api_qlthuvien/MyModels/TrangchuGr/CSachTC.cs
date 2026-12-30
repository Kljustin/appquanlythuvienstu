using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.TrangchuGr
{
    public class CSachTC
    {
        public string Masach { get; set; } = null!;
        public string Tensach { get; set; } = null!;
        public string? Mota { get; set; }
        public int Soluong { get; set; }
        public double? Dongia { get; set; }
        public DateTime? Ngayph { get; set; }
        public string Ngayphview
        {
            get
            {
                if(Ngayph == null) return string.Empty;
                return Ngayph.Value.ToShortDateString();
            }
        }
        public string? Biatrc { get; set; }
        public string? Biasau { get; set; }
        public string Tentg { get; set; } = null!;
        public string Tennxb { get; set; } = null!;
        public string Tendm { get; set; } = null!;
        public string Tenkesach { get; set; } = null!;
        public string Tenloaisach { get; set; } = null!;
        public bool Dangsach { get; set; }
        public static CSachTC chuyendoi(Sach s)
        {
            if (s == null) return null;
            CSachTC sach = new CSachTC();
            sach.Masach = s.Masach;
            sach.Tensach = s.Tensach;
            sach.Mota = s.Mota;
            sach.Soluong = s.Soluong;
            sach.Dongia = s.Dongia;
            sach.Ngayph = s.Ngayph;
            sach.Biatrc = s.Biatrc;
            sach.Biasau = s.Biasau;
            QLThuvienContext db = new QLThuvienContext();
            Tacgium t = db.Tacgia.Find(s.Matg);
            Nhaxuatban n = db.Nhaxuatbans.Find(s.Manxb);
            Danhmuc d = db.Danhmucs.Find(s.Madm);
            Kesach k = db.Kesaches.Find(s.Makesach);
            Loaisach l = db.Loaisaches.Find(s.Maloaisach);
            sach.Tentg = t.Tentg;
            sach.Tennxb = n.Tennxb;
            sach.Tendm = d.Tendm;
            sach.Tenkesach = k.Tenkesach;
            sach.Tenloaisach = l.Tenloaisach;
            sach.Dangsach = l.Dangsach;
            return sach;
        }
    }
}

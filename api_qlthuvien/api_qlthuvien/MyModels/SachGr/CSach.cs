using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.SachGr
{
    public class CSach
    {
        public string Masach { get; set; } = null!;
        public string Tensach { get; set; } = null!;
        public int Soluong { get; set; }
        public int? Luongton { get; set; }
        public double? Dongia { get; set; }
        public bool Phathanh { get; set; }
        public bool Filesach { get; set; }
        public bool Congkhai { get; set; }
        public bool Trangthai { get; set; }
        public string Maloaisach { get; set; } = null!;
        public string Tenloaisach { get; set; } = null!;
        public bool Dangsach { get; set; }
        public string Matg { get; set; } = null!;
        public string Tentg
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                Tacgium tg = db.Tacgia.Find(this.Matg);
                return tg.Tentg;
            }
        }
        public DateTime? Ngayph { get; set; }
        public string Ngayphview
        {
            get
            {
                return Ngayph.HasValue ? Ngayph.Value.ToShortDateString() : "";
            }
        }
        public static CSach chuyendoi(Sach s)
        {
            if (s != null)
            {
                CSach sm = new CSach
                {
                    Masach = s.Masach,
                    Tensach = s.Tensach,
                    Soluong = s.Soluong,
                    Dongia = s.Dongia,
                    Filesach = string.IsNullOrEmpty(s.Filesach),
                    Trangthai = s.Trangthai,
                    Maloaisach = s.Maloaisach,
                    Matg = s.Matg,
                    Ngayph = s.Ngayph
                };
                QLThuvienContext db = new QLThuvienContext();
                Loaisach l = db.Loaisaches.Find(sm.Maloaisach);
                sm.Dangsach = l.Dangsach;
                sm.Tenloaisach = l.Tenloaisach;
                return sm;
            }
            return null;
        }
    }
}

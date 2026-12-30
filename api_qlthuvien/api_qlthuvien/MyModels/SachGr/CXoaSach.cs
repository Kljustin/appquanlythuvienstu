using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.SachGr
{
    public class CXoaSach
    {
        public string Masach { get; set; } = null!;
        public string Tensach { get; set; } = null!;
        public string? Mota { get; set; }
        public int Soluong { get; set; }
        public int? Luongton { get; set; }
        public double? Dongia { get; set; }
        public string? Isbn { get; set; }
        public DateTime? Ngayph { get; set; }
        public bool Phathanh { get; set; }
        public bool Congkhai { get; set; }
        public bool Trangthai { get; set; }
        public string? Ghichu { get; set; }
        public bool Cothexoa { get; set; }
        public static CXoaSach chuyendoi(Sach s)
        {
            if (s == null) return null;
            CXoaSach sx = new CXoaSach
            {
                Masach = s.Masach,
                Tensach = s.Tensach,
                Mota = s.Mota,
                Soluong = s.Soluong,
                Luongton = s.Luongton,
                Dongia = s.Dongia,
                Isbn = s.Isbn,
                Ngayph = s.Ngayph,
                Phathanh = s.Phathanh,
                Congkhai = s.Congkhai,
                Trangthai = s.Trangthai,
                Ghichu = s.Ghichu,
                Cothexoa = true
            };
            QLThuvienContext db = new QLThuvienContext();
            Chitietdonnhap ctn = db.Chitietdonnhaps.Where(t=>t.Masach == s.Masach)
                .FirstOrDefault();
            if (ctn != null && sx.Cothexoa == true) sx.Cothexoa = false;
            Chitietban ctb = db.Chitietbans.Where(t => t.Masach == s.Masach)
                .FirstOrDefault();
            if (ctb != null && sx.Cothexoa == true) sx.Cothexoa = false;
            Chitietmuon ctm = db.Chitietmuons.Where(t => t.Masach == s.Masach)
                .FirstOrDefault();
            if (ctm != null && sx.Cothexoa == true) sx.Cothexoa = false;
            Chitiettra ctt = db.Chitiettras.Where(t => t.Masach == s.Masach)
                .FirstOrDefault();
            if (ctt != null && sx.Cothexoa == true) sx.Cothexoa = false;
            Chitietqc ctq = db.Chitietqcs.Where(t => t.Masach == s.Masach)
                .FirstOrDefault();
            if (ctq != null && sx.Cothexoa == true) sx.Cothexoa = false;
            return sx;
        }
    }
}

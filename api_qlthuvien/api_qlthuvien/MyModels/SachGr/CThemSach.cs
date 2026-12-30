using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.SachGr
{
    public class CThemSach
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
        public string? Biatrc { get; set; }
        public string? Biasau { get; set; }
        public string? Filesach { get; set; }
        public bool Congkhai { get; set; }
        public bool Trangthai { get; set; }
        public string? Ghichu { get; set; }
        public string Matg { get; set; } = null!;
        public string Manxb { get; set; } = null!;
        public string Madm { get; set; } = null!;
        public string Makesach { get; set; } = null!;
        public string Maloaisach { get; set; } = null!;
        public static Sach chuyendoi(CThemSach s)
        {
            if (s == null) return null;
            Sach sm = new Sach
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
                Biatrc = s.Biatrc,
                Biasau = s.Biasau,
                Filesach = s.Filesach,
                Congkhai = s.Congkhai,
                Trangthai = s.Trangthai,
                Ghichu = s.Ghichu,
                Matg = s.Matg,
                Manxb = s.Manxb,
                Madm = s.Madm,
                Makesach = s.Makesach,
                Maloaisach = s.Maloaisach,
            };
            return sm;
        }
    }
}

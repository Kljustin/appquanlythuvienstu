namespace api_qlthuvien.MyModels.SachGr
{
    public class CThemSachFile
    {
        public string Tensach { get; set; } = null!;
        public string? Mota { get; set; }
        public int Soluong { get; set; }
        public int? Luongton { get; set; }
        public double? Dongia { get; set; }
        public string? Isbn { get; set; }
        public DateTime? Ngayph { get; set; }
        public bool Phathanh { get; set; }
        public IFormFile? Biatrc { get; set; }
        public IFormFile? Biasau { get; set; }
        public IFormFile? Filesach { get; set; }
        public bool Congkhai { get; set; }
        public bool Trangthai { get; set; }
        public string? Ghichu { get; set; }
        public string Matg { get; set; } = null!;
        public string Manxb { get; set; } = null!;
        public string Madm { get; set; } = null!;
        public string Makesach { get; set; } = null!;
        public string Maloaisach { get; set; } = null!;
    }
}

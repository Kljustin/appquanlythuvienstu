using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Sach
    {
        public Sach()
        {
            Chitietbans = new HashSet<Chitietban>();
            Chitietdonnhaps = new HashSet<Chitietdonnhap>();
            Chitietmuons = new HashSet<Chitietmuon>();
            Chitietqcs = new HashSet<Chitietqc>();
            Chitiettras = new HashSet<Chitiettra>();
        }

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

        public virtual Danhmuc MadmNavigation { get; set; } = null!;
        public virtual Kesach MakesachNavigation { get; set; } = null!;
        public virtual Loaisach MaloaisachNavigation { get; set; } = null!;
        public virtual Nhaxuatban ManxbNavigation { get; set; } = null!;
        public virtual Tacgium MatgNavigation { get; set; } = null!;
        public virtual ICollection<Chitietban> Chitietbans { get; set; }
        public virtual ICollection<Chitietdonnhap> Chitietdonnhaps { get; set; }
        public virtual ICollection<Chitietmuon> Chitietmuons { get; set; }
        public virtual ICollection<Chitietqc> Chitietqcs { get; set; }
        public virtual ICollection<Chitiettra> Chitiettras { get; set; }
    }
}

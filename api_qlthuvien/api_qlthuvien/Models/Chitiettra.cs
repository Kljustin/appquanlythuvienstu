using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Chitiettra
    {
        public string Matra { get; set; } = null!;
        public string Masach { get; set; } = null!;
        public int Soluong { get; set; }
        public DateTime Ngaytra { get; set; }
        public string Tinhtrangsach { get; set; } = null!;
        public bool Trangthai { get; set; }
        public bool Trangthaitra { get; set; }

        public virtual Sach MasachNavigation { get; set; } = null!;
        public virtual Trasach MatraNavigation { get; set; } = null!;
    }
}

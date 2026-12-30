using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Chitietdonnhap
    {
        public string Manhap { get; set; } = null!;
        public string Masach { get; set; } = null!;
        public int Soluong { get; set; }
        public double Tongtien { get; set; }

        public virtual Nhapsach ManhapNavigation { get; set; } = null!;
        public virtual Sach MasachNavigation { get; set; } = null!;
    }
}

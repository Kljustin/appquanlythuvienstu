using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Chitietban
    {
        public string Masach { get; set; } = null!;
        public string Maban { get; set; } = null!;
        public int Soluong { get; set; }
        public double Tongtien { get; set; }

        public virtual Bansach MabanNavigation { get; set; } = null!;
        public virtual Sach MasachNavigation { get; set; } = null!;
    }
}

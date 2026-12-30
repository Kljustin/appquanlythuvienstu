using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Chitietmuon
    {
        public string Mamuon { get; set; } = null!;
        public string Masach { get; set; } = null!;
        public int Soluong { get; set; }
        public DateTime Ngaytra { get; set; }
        public bool Trangthai { get; set; }
        public bool Trangthaitra { get; set; }
        public int Solangiahan { get; set; }

        public virtual Muonsach MamuonNavigation { get; set; } = null!;
        public virtual Sach MasachNavigation { get; set; } = null!;
    }
}

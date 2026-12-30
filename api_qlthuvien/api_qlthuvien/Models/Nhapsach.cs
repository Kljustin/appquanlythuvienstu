using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Nhapsach
    {
        public Nhapsach()
        {
            Chitietdonnhaps = new HashSet<Chitietdonnhap>();
        }

        public string Manhap { get; set; } = null!;
        public DateTime Ngaynhap { get; set; }
        public double Thanhtien { get; set; }
        public string? Ghichu { get; set; }
        public string Mancc { get; set; } = null!;

        public virtual Nhacungcap ManccNavigation { get; set; } = null!;
        public virtual ICollection<Chitietdonnhap> Chitietdonnhaps { get; set; }
    }
}

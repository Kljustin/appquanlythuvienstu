using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Bansach
    {
        public Bansach()
        {
            Chitietbans = new HashSet<Chitietban>();
            Lichsumuahangs = new HashSet<Lichsumuahang>();
        }

        public string Maban { get; set; } = null!;
        public DateTime Ngayban { get; set; }
        public double Thanhtien { get; set; }
        public string Mapttt { get; set; } = null!;
        public bool Trthaitt { get; set; }
        public string? Ghichu { get; set; }

        public virtual Phuongthucthanhtoan MaptttNavigation { get; set; } = null!;
        public virtual ICollection<Chitietban> Chitietbans { get; set; }
        public virtual ICollection<Lichsumuahang> Lichsumuahangs { get; set; }
    }
}

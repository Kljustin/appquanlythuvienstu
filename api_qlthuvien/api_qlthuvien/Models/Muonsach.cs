using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Muonsach
    {
        public Muonsach()
        {
            Chitietmuons = new HashSet<Chitietmuon>();
        }

        public string Mamuon { get; set; } = null!;
        public DateTime Ngaymuon { get; set; }
        public string? Ghichu { get; set; }
        public string Mand { get; set; } = null!;

        public virtual Nguoidung MandNavigation { get; set; } = null!;
        public virtual ICollection<Chitietmuon> Chitietmuons { get; set; }
    }
}

using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Lichsumuahang
    {
        public string Mals { get; set; } = null!;
        public DateTime Ngaymua { get; set; }
        public string Maban { get; set; } = null!;
        public string Mand { get; set; } = null!;

        public virtual Bansach MabanNavigation { get; set; } = null!;
        public virtual Nguoidung MandNavigation { get; set; } = null!;
    }
}

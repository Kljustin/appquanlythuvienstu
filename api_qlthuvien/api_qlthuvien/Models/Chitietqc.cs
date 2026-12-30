using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Chitietqc
    {
        public string Masach { get; set; } = null!;
        public string Maqc { get; set; } = null!;
        public string? Ghichu { get; set; }

        public virtual Quangcao MaqcNavigation { get; set; } = null!;
        public virtual Sach MasachNavigation { get; set; } = null!;
    }
}

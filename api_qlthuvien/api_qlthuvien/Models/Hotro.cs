using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Hotro
    {
        public string Maht { get; set; } = null!;
        public string? Tieude { get; set; }
        public string Noidung { get; set; } = null!;
        public string? Traloi { get; set; }
        public string? Ghichu { get; set; }
        public bool Tinhtrang { get; set; }
        public string Mand { get; set; } = null!;

        public virtual Nguoidung MandNavigation { get; set; } = null!;
    }
}

using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Loainguoidung
    {
        public Loainguoidung()
        {
            Nguoidungs = new HashSet<Nguoidung>();
        }

        public string Maloai { get; set; } = null!;
        public string Tenloai { get; set; } = null!;
        public int Sosachtoida { get; set; }
        public string? Ghichu { get; set; }

        public virtual ICollection<Nguoidung> Nguoidungs { get; set; }
    }
}

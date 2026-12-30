using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Tacgium
    {
        public Tacgium()
        {
            Saches = new HashSet<Sach>();
        }

        public string Matg { get; set; } = null!;
        public string Tentg { get; set; } = null!;
        public string Namsinh { get; set; } = null!;
        public string? Thongtin { get; set; }

        public virtual ICollection<Sach> Saches { get; set; }
    }
}

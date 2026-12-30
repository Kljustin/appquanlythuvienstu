using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Danhmuc
    {
        public Danhmuc()
        {
            Saches = new HashSet<Sach>();
        }

        public string Madm { get; set; } = null!;
        public string Tendm { get; set; } = null!;

        public virtual ICollection<Sach> Saches { get; set; }
    }
}

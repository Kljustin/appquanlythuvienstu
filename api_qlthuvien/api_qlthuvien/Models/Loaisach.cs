using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Loaisach
    {
        public Loaisach()
        {
            Saches = new HashSet<Sach>();
        }

        public string Maloaisach { get; set; } = null!;
        public string Tenloaisach { get; set; } = null!;
        public bool Dangsach { get; set; }

        public virtual ICollection<Sach> Saches { get; set; }
    }
}

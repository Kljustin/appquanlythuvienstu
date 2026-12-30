using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Kesach
    {
        public Kesach()
        {
            Saches = new HashSet<Sach>();
        }

        public string Makesach { get; set; } = null!;
        public string Tenkesach { get; set; } = null!;

        public virtual ICollection<Sach> Saches { get; set; }
    }
}

using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Nhacungcap
    {
        public Nhacungcap()
        {
            Nhapsaches = new HashSet<Nhapsach>();
        }

        public string Mancc { get; set; } = null!;
        public string Tenncc { get; set; } = null!;
        public double Kinhphi { get; set; }

        public virtual ICollection<Nhapsach> Nhapsaches { get; set; }
    }
}

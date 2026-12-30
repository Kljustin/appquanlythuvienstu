using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Phuongthucthanhtoan
    {
        public Phuongthucthanhtoan()
        {
            Bansaches = new HashSet<Bansach>();
        }

        public string Mapttt { get; set; } = null!;
        public string Tenpttt { get; set; } = null!;

        public virtual ICollection<Bansach> Bansaches { get; set; }
    }
}

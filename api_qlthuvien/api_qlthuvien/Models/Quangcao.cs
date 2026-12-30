using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Quangcao
    {
        public Quangcao()
        {
            Chitietqcs = new HashSet<Chitietqc>();
        }

        public string Maqc { get; set; } = null!;
        public string Tenqc { get; set; } = null!;
        public string Hinhanh { get; set; } = null!;

        public virtual ICollection<Chitietqc> Chitietqcs { get; set; }
    }
}

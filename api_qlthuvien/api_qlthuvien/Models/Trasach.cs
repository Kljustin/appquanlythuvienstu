using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Trasach
    {
        public Trasach()
        {
            Chitiettras = new HashSet<Chitiettra>();
        }

        public string Matra { get; set; } = null!;
        public int Soluong { get; set; }

        public virtual ICollection<Chitiettra> Chitiettras { get; set; }
    }
}

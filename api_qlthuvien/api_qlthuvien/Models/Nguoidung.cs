using System;
using System.Collections.Generic;

namespace api_qlthuvien.Models
{
    public partial class Nguoidung
    {
        public Nguoidung()
        {
            Hotros = new HashSet<Hotro>();
            Lichsumuahangs = new HashSet<Lichsumuahang>();
            Muonsaches = new HashSet<Muonsach>();
        }

        public string Mand { get; set; } = null!;
        public string Tennd { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Matkhau { get; set; } = null!;
        public bool Hoivien { get; set; }
        public DateTime? Ngaydkhv { get; set; }
        public DateTime? Ngayhhhv { get; set; }
        public string Maloai { get; set; } = null!;

        public virtual Loainguoidung MaloaiNavigation { get; set; } = null!;
        public virtual ICollection<Hotro> Hotros { get; set; }
        public virtual ICollection<Lichsumuahang> Lichsumuahangs { get; set; }
        public virtual ICollection<Muonsach> Muonsaches { get; set; }
    }
}

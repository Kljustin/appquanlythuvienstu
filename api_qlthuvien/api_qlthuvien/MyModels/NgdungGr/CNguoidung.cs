using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NgdungGr
{
    public class CNguoidung
    {
        public string Mand { get; set; } = null!;
        public string Tennd { get; set; } = null!;
        public string Email { get; set; } = null!;
        public bool Hoivien { get; set; }
        public DateTime? Ngaydkhv { get; set; }
        public string Ngaydkhvview
        {
            get
            {
                return this.Ngaydkhv.HasValue ? this.Ngaydkhv.Value.ToShortDateString() 
                    : string.Empty;
            }
        }
        public DateTime? Ngayhhhv { get; set; }
        public string Ngayhhhvview
        {
            get
            {
                return this.Ngayhhhv.HasValue ? this.Ngayhhhv.Value.ToShortDateString()
                    : string.Empty;
            }
        }
        public string Maloai { get; set; } = null!;
        public string Tenloai { get; set; } = null!;
        public static CNguoidung chuyendoi(Nguoidung n)
        {
            if (n == null) return null;
            CNguoidung c = new CNguoidung();
            c.Mand = n.Mand;
            c.Tennd = n.Tennd;
            c.Email = n.Email;
            c.Hoivien = n.Hoivien;
            c.Ngaydkhv = n.Ngaydkhv;
            c.Ngayhhhv = n.Ngayhhhv;
            c.Maloai = n.Maloai;
            QLThuvienContext db = new QLThuvienContext();
            Loainguoidung l = db.Loainguoidungs.Find(c.Maloai);
            c.Tenloai = l.Tenloai;
            return c;
        }
    }
}

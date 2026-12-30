using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhacungcapGr
{
    public class CNhacungcap
    {
        public string Mancc { get; set; } = null!;
        public string Tenncc { get; set; } = null!;
        public double Kinhphi { get; set; }
        public int soluong
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                int sol = 0;
                List<Nhapsach> dsdn = db.Nhapsaches.Where(t => t.Mancc == Mancc).ToList();
                foreach(Nhapsach n in dsdn)
                {
                    List<Chitietdonnhap> lctdn = db.Chitietdonnhaps.Where(t => t.Manhap == n.Manhap).ToList();
                    foreach(Chitietdonnhap ct in lctdn)
                    {
                        sol += ct.Soluong;
                    }
                }
                return sol;
            }
        }
        public static CNhacungcap chuyendoi(Nhacungcap c)
        {
            if (c != null)
            {
                return new CNhacungcap
                {
                    Mancc = c.Mancc,
                    Tenncc = c.Tenncc,
                    Kinhphi = c.Kinhphi
                };
            }
            return null;
        }
    }
}

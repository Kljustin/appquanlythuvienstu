using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhacungcapGr
{
    public class CXoaNhacungcap
    {
        public string Mancc { get; set; } = null!;
        public string Tenncc { get; set; } = null!;
        public double Kinhphi { get; set; }
        public bool Cothexoa { get; set; }
        public static CXoaNhacungcap chuyendoi(Nhacungcap t)
        {
            if (t == null) return null;
            CXoaNhacungcap tg = new CXoaNhacungcap
            {
                Mancc = t.Mancc,
                Tenncc = t.Tenncc,
                Kinhphi = t.Kinhphi,
                Cothexoa = true
            };
            QLThuvienContext db = new QLThuvienContext();
            if (db.Nhapsaches.Where(x => x.Mancc == t.Mancc).FirstOrDefault() != null)
            {
                tg.Cothexoa = false;
            }
            return tg;
        }
    }
}

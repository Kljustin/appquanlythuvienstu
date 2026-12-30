using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.DanhmucGr
{
    public class CXoaDanhmuc
    {
        public string Madm { get; set; } = null!;
        public string Tendm { get; set; } = null!;
        public bool Cothexoa { get; set; }
        public static CXoaDanhmuc chuyendoi(Danhmuc d)
        {
            if (d == null) return null;
            CXoaDanhmuc dm = new CXoaDanhmuc
            {
                Madm = d.Madm,
                Tendm = d.Tendm,
                Cothexoa = true
            };
            QLThuvienContext db = new QLThuvienContext();
            if (db.Saches.Where(x => x.Madm == d.Madm).FirstOrDefault() != null)
            {
                dm.Cothexoa = false;
            }
            return dm;
        }
    }
}

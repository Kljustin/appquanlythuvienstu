using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.KesachGr
{
    public class CXoaKesach
    {
        public string Makesach { get; set; } = null!;
        public string Tenkesach { get; set; } = null!;
        public bool Cothexoa { get; set; }
        public static CXoaKesach chuyendoi(Kesach k)
        {
            if (k == null) return null;
            CXoaKesach ks = new CXoaKesach
            {
                Makesach = k.Makesach,
                Tenkesach = k.Tenkesach,
                Cothexoa = true
            };
            QLThuvienContext db = new QLThuvienContext();
            if (db.Saches.Where(x => x.Makesach == k.Makesach).FirstOrDefault() != null)
            {
                ks.Cothexoa = false;
            }
            return ks;
        }
    }
}

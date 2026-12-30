using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhaxuatbanGr
{
    public class CXoaNhaxuatban
    {
        public string Manxb { get; set; } = null!;
        public string Tennxb { get; set; } = null!;
        public bool Cothexoa { get; set; }
        public static CXoaNhaxuatban chuyendoi(Nhaxuatban n)
        {
            if (n == null) return null;
            CXoaNhaxuatban nxb = new CXoaNhaxuatban
            {
                Manxb = n.Manxb,
                Tennxb = n.Tennxb,
                Cothexoa = true
            };
            QLThuvienContext db = new QLThuvienContext();
            if (db.Saches.Where(x => x.Manxb == n.Manxb).FirstOrDefault() != null)
            {
                nxb.Cothexoa = false;
            }
            return nxb;
        }
    }
}

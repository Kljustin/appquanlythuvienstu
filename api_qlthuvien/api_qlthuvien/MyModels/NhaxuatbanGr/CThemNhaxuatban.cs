using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhaxuatbanGr
{
    public class CThemNhaxuatban
    {
        public string Tennxb { get; set; } = null!;
        public static Nhaxuatban chuyendoi(CThemNhaxuatban n)
        {
            if (n == null) return null;
            Nhaxuatban nxb = new Nhaxuatban
            {
                Tennxb = n.Tennxb
            };
            QLThuvienContext db = new QLThuvienContext();
            int count = 1;
            string ma = "nxb" + count;
            bool flag = false;
            do
            {
                if (db.Nhaxuatbans.Find(ma) == null)
                {
                    nxb.Manxb = ma;
                    flag = true;
                }
                else
                {
                    count++;
                    ma = "nxb" + count;
                }
            } while (flag == false);
            return nxb;
        }
    }
}

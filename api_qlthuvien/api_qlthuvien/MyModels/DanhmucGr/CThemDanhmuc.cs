using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.DanhmucGr
{
    public class CThemDanhmuc
    {
        public string Tendm { get; set; } = null!;
        public static Danhmuc chuyendoi(CThemDanhmuc d)
        {
            if (d == null) return null;
            Danhmuc dm = new Danhmuc
            {
                Tendm = d.Tendm
            };
            QLThuvienContext db = new QLThuvienContext();
            int count = 1;
            string ma = "dm" + count;
            bool flag = false;
            do
            {
                if (db.Danhmucs.Find(ma) == null)
                {
                    dm.Madm = ma;
                    flag = true;
                }
                else
                {
                    count++;
                    ma = "dm" + count;
                }
            } while (flag == false);
            return dm;
        }
    }
}

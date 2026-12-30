using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.KesachGr
{
    public class CThemKesach
    {
        public string Tenkesach { get; set; } = null!;
        public static Kesach chuyendoi(CThemKesach k)
        {
            if (k == null) return null;
            Kesach ks = new Kesach
            {
                Tenkesach = k.Tenkesach
            };
            QLThuvienContext db = new QLThuvienContext();
            int count = 1;
            string ma = "ks" + count;
            bool flag = false;
            do
            {
                if (db.Kesaches.Find(ma) == null)
                {
                    ks.Makesach = ma;
                    flag = true;
                }
                else
                {
                    count++;
                    ma = "ks" + count;
                }
            } while (flag == false);
            return ks;
        }
    }
}

using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.LoaisachGr
{
    public class CThemLoaisach
    {
        public string Tenloaisach { get; set; } = null!;
        public bool Dangsach { get; set; }
        public static Loaisach chuyendoi(CThemLoaisach ls)
        {
            if (ls == null) return null;
            Loaisach l = new Loaisach
            {
                Tenloaisach = ls.Tenloaisach,
                Dangsach = ls.Dangsach,
            };
            QLThuvienContext db = new QLThuvienContext();
            int count = 1;
            string ma = "ls" + count;
            bool flag = false;
            do
            {
                if (db.Loaisaches.Find(ma) == null)
                {
                    l.Maloaisach = ma;
                    flag = true;
                }
                else
                {
                    count++;
                    ma = "ls" + count;
                }
            } while (flag == false);
            return l;
        }
    }
}

using api_qlthuvien.Models;
using api_qlthuvien.MyModels.SachGr;

namespace api_qlthuvien.MyModels.LoaisachGr
{
    public class CLoaisach
    {
        public string Maloaisach { get; set; } = null!;
        public string Tenloaisach { get; set; } = null!;
        public bool Dangsach { get; set; }
        public int Soluong {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                int sol = db.Saches.Where(t => t.Maloaisach == Maloaisach).Count();
                return sol;
            }
        }
        public static CLoaisach chuyendoi(Loaisach l)
        {
            if (l != null)
            {
                return new CLoaisach
                {
                    Maloaisach = l.Maloaisach,
                    Tenloaisach = l.Tenloaisach,
                    Dangsach = l.Dangsach,
                };
            }
            return null;
        }
    }
}

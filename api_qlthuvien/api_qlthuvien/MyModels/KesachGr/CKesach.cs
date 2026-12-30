using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.KesachGr
{
    public class CKesach
    {
        public string Makesach { get; set; } = null!;
        public string Tenkesach { get; set; } = null!;
        public int Soluongsachcuon
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Loaisach> lks = db.Loaisaches.Where(t => t.Dangsach == true).ToList();
                int sosach = 0;
                foreach (Loaisach l in lks)
                {
                    int sol = db.Saches.Where(t=>t.Maloaisach == l.Maloaisach && t.Makesach == Makesach).Count();
                    sosach += sol;
                }
                return sosach;
            }
        }
        public int Soluongsachfile
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Loaisach> lks = db.Loaisaches.Where(t => t.Dangsach == false).ToList();
                int sosach = 0;
                foreach (Loaisach l in lks)
                {
                    int sol = db.Saches.Where(t => t.Maloaisach == l.Maloaisach && t.Makesach == Makesach).Count();
                    sosach += sol;
                }
                return sosach;
            }
        }
        public static CKesach chuyendoi(Kesach k)
        {
            if (k != null)
            {
                return new CKesach
                {
                    Makesach = k.Makesach,
                    Tenkesach = k.Tenkesach,
                };
                
            }
            return null;
        }
    }
}

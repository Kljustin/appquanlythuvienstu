using api_qlthuvien.Models;
using api_qlthuvien.MyModels.KesachGr;

namespace api_qlthuvien.MyModels.DanhmucGr
{
    public class CDanhmuc
    {
        public string Madm { get; set; } = null!;
        public string Tendm { get; set; } = null!;
        public int Soluongsachcuon
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Loaisach> lks = db.Loaisaches.Where(t => t.Dangsach == true).ToList();
                int sosach = 0;
                foreach (Loaisach l in lks)
                {
                    int sol = db.Saches.Where(t => t.Maloaisach == l.Maloaisach && t.Madm == Madm).Count();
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
                    int sol = db.Saches.Where(t => t.Maloaisach == l.Maloaisach && t.Madm == Madm).Count();
                    sosach += sol;
                }
                return sosach;
            }
        }
        public static CDanhmuc chuyendoi(Danhmuc d)
        {
            if (d != null)
            {
                return new CDanhmuc
                {
                    Madm = d.Madm,
                    Tendm = d.Tendm,
                };
            }
            return null;
        }
    }
}

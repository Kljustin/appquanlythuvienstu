using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.TacgiaGr
{
    public class CTacgia
    {
        public string Matg { get; set; } = null!;
        public string Tentg { get; set; } = null!;
        public string Namsinh { get; set; } = null!;
        public string? Thongtin { get; set; }
        public int Soluongsachcuon
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Loaisach> lks = db.Loaisaches.Where(t => t.Dangsach == true).ToList();
                int sosach = 0;
                foreach (Loaisach l in lks)
                {
                    int sol = db.Saches.Where(t => t.Maloaisach == l.Maloaisach && t.Matg == Matg).Count();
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
                    int sol = db.Saches.Where(t => t.Maloaisach == l.Maloaisach && t.Matg == Matg).Count();
                    sosach += sol;
                }
                return sosach;
            }
        }
        public static CTacgia chuyendoi(Tacgium t)
        {
            if (t != null)
            {
                return new CTacgia
                {
                    Matg = t.Matg,
                    Tentg = t.Tentg,
                    Namsinh = t.Namsinh,
                    Thongtin = t.Thongtin,
                };
            }
            return null;
        }
    }
}

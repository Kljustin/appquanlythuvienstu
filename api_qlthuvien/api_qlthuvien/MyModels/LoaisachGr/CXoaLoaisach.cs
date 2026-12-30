using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.LoaisachGr
{
    public class CXoaLoaisach
    {
        public string Maloaisach { get; set; } = null!;
        public string Tenloaisach { get; set; } = null!;
        public bool Dangsach { get; set; }
        public bool Cothexoa { get; set; }
        public static CXoaLoaisach chuyendoi(Loaisach l)
        {
            if (l == null) return null;
            CXoaLoaisach ls = new CXoaLoaisach
            {
                Maloaisach = l.Maloaisach,
                Tenloaisach = l.Tenloaisach,
                Dangsach = l.Dangsach,
                Cothexoa = true
            };
            QLThuvienContext db = new QLThuvienContext();
            if (db.Saches.Where(x => x.Maloaisach == l.Maloaisach).FirstOrDefault() != null)
            {
                ls.Cothexoa = false;
            }
            return ls;
        }
    }
}

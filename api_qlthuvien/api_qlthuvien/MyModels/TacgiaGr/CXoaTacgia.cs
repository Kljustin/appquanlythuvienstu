using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.TacgiaGr
{
    public class CXoaTacgia
    {
        public string Matg { get; set; } = null!;
        public string Tentg { get; set; } = null!;
        public string Namsinh { get; set; } = null!;
        public string? Thongtin { get; set; }
        public bool Cothexoa { get; set; }
        public static CXoaTacgia chuyendoi(Tacgium t)
        {
            if (t == null) return null;
            CXoaTacgia tg = new CXoaTacgia
            {
                Matg = t.Matg,
                Tentg = t.Tentg,
                Namsinh = t.Namsinh,
                Thongtin = t.Thongtin,
                Cothexoa = true
            };
            QLThuvienContext db = new QLThuvienContext();
            if(db.Saches.Where(x => x.Matg == t.Matg).FirstOrDefault() != null )
            {
                tg.Cothexoa = false;
            }
            return tg;
        }
    }
}

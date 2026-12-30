using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.TacgiaGr
{
    public class CThemTacgia
    {
        public string Tentg { get; set; } = null!;
        public string Namsinh { get; set; } = null!;
        public string? Thongtin { get; set; }
        public static Tacgium chuyendoi(CThemTacgia t)
        {
            if (t == null) return null;
            Tacgium tg = new Tacgium();
            tg.Tentg = t.Tentg;
            tg.Namsinh = t.Namsinh;
            tg.Thongtin = t.Thongtin;
            QLThuvienContext db = new QLThuvienContext();
            int count = 1;
            string ma = "tg" + count;
            bool flag = false;
            do
            {
                if (db.Tacgia.Find(ma) == null)
                {
                    tg.Matg = ma;
                    flag = true;
                }
                else
                {
                    count++;
                    ma = "tg" + count;
                }
            } while (flag == false);
            return tg;
        }
    }
}

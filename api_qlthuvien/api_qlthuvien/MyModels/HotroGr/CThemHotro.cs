using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.HotroGr
{
    public class CThemHotro
    {
        public string? Tieude { get; set; }
        public string Noidung { get; set; } = null!;
        public string Mand { get; set; } = null!;
        public static Hotro chuyendoi(CThemHotro ch)
        {
            if (ch == null) return null;
            Hotro h = new Hotro();
            h.Tieude = ch.Tieude;
            h.Noidung = ch.Noidung;
            h.Mand = ch.Mand;
            h.Traloi = "";
            h.Ghichu = "";
            h.Tinhtrang = false;
            QLThuvienContext db = new QLThuvienContext();
            int count = 1;
            string ma = "ht" + count;
            bool flag = false;
            do
            {
                if (db.Hotros.Find(ma) == null)
                {
                    h.Maht = ma;
                    flag = true;
                }
                else
                {
                    count++;
                    ma = "ht" + count;
                }
            } while (flag == false);
            return h;
        }
    }
}

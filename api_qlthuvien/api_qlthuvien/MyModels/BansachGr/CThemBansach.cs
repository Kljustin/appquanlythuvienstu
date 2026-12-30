using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.BansachGr
{
    public class CThemBansach
    {
        public string Mapttt { get; set; } = null!;
        public string? Ghichu { get; set; }
        public static Bansach chuyendoi(CThemBansach b)
        {
            if (b == null) return null;
            Bansach bs = new Bansach();
            bs.Ngayban = DateTime.Now;
            bs.Thanhtien = 0;
            bs.Mapttt = b.Mapttt;
            bs.Trthaitt = false;
            bs.Ghichu = b.Ghichu;
            QLThuvienContext db = new QLThuvienContext();
            int count = 1;
            string ma = "b" + count;
            bool flag = false;
            do
            {
                if (db.Bansaches.Find(ma) == null)
                {
                    bs.Maban = ma;
                    flag = true;
                }
                else
                {
                    count++;
                    ma = "b" + count;
                }
            } while (flag == false);
            return bs;
        }
    }
}

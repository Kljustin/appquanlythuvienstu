using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.ThongkeGr
{
    public class CThongkedoanhthu
    {
        public string Maban { get; set; } = null!;
        public DateTime Ngayban { get; set; }
        public string Ngaybanview
        {
            get
            {
                return Ngayban.ToShortDateString();
            }
        }
        public double Thanhtien { get; set; }
        public string Mapttt { get; set; } = null!;
        public string Tenpttt
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                Phuongthucthanhtoan pt = db.Phuongthucthanhtoans.Find(this.Mapttt);
                return pt.Tenpttt;
            }
        }
        public static CThongkedoanhthu chuyendoi(Bansach bs)
        {
            if (bs == null) return null;
            return new CThongkedoanhthu
            {
                Maban = bs.Maban,
                Ngayban = bs.Ngayban,
                Thanhtien = bs.Thanhtien,
                Mapttt = bs.Mapttt,
            };
        }
    }
}

using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.PTTTGr
{
    public class CPhuongthucthanhtoan
    {
        public string Mapttt { get; set; } = null!;
        public string Tenpttt { get; set; } = null!;
        public static CPhuongthucthanhtoan chuyendoi(Phuongthucthanhtoan p)
        {
            if (p == null) return null;
            return new CPhuongthucthanhtoan
            {
                Mapttt = p.Mapttt,
                Tenpttt = p.Tenpttt,
            };
        }
    }
}

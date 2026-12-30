using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.MuonsachGr
{
    public class CThemChitietmuon
    {
        public string Mamuon { get; set; } = null!;
        public string Masach { get; set; } = null!;
        public int Soluong { get; set; }
        public static Chitietmuon chuyendoi(CThemChitietmuon c)
        {
            if (c == null) return null;
            Chitietmuon ctm = new Chitietmuon();
            ctm.Mamuon = c.Mamuon;
            ctm.Masach = c.Masach;
            ctm.Soluong = c.Soluong;
            DateTime ngaytra = DateTime.Now;
            ctm.Ngaytra = ngaytra.AddDays(7);
            ctm.Trangthai = false;
            ctm.Trangthaitra = true;
            ctm.Solangiahan = 0;
            return ctm;
        }
    }
}

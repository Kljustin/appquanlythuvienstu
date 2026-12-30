using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.QuangcaoGr
{
    public class CQuangcao
    {
        public string Maqc { get; set; } = null!;
        public string Tenqc { get; set; } = null!;
        public string Hinhanh { get; set; } = null!;
        public static CQuangcao chuyendoi(Quangcao a)
        {
            if (a == null) return null;
            return new CQuangcao
            {
                Maqc = a.Maqc,
                Tenqc = a.Tenqc,
                Hinhanh = a.Hinhanh,
            };
        }
    }
}

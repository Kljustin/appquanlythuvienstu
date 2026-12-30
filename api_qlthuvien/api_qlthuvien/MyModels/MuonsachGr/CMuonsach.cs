using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.MuonsachGr
{
    public class CMuonsach
    {
        public string Mamuon { get; set; } = null!;
        public DateTime Ngaymuon { get; set; }
        public string? Ghichu { get; set; }
        public string Mand { get; set; } = null!;
        public string Tennd { get; set; }

        public static CMuonsach chuyendoi(Muonsach m)
        {
            if (m == null) return null;
            CMuonsach cm = new CMuonsach
            {
                Mamuon = m.Mamuon,
                Ngaymuon = m.Ngaymuon,
                Ghichu = m.Ghichu,
                Mand = m.Mand,
            };
            QLThuvienContext db = new QLThuvienContext();
            Nguoidung n = db.Nguoidungs.Find(m.Mand);
            cm.Tennd = n.Tennd;
            return cm;
        }
    }
}

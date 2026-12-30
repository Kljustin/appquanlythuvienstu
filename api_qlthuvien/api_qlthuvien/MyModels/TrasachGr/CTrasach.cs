using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.TrasachGr
{
    public class CTrasach
    {
        public string Matra { get; set; } = null!;
        public int Soluong { get; set; }
        public string Tennd
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                Muonsach ms = db.Muonsaches.Find(Matra);
                Nguoidung nd = db.Nguoidungs.Find(ms.Mand);
                return nd.Tennd;
            }
        }
        public static CTrasach chuyendoi(Trasach t)
        {
            if (t == null) return null;
            return new CTrasach
            {
                Matra = t.Matra,
                Soluong = t.Soluong,
            };
        }
    }
}

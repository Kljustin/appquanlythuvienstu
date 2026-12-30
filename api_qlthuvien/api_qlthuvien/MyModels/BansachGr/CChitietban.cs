using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.BansachGr
{
    public class CChitietban
    {
        public string Masach { get; set; } = null!;
        public string Tensach { get; set; }
        public double? Dongia { get; set; }
        public string Maban { get; set; } = null!;
        public int Soluong { get; set; }
        public double Tongtien { get; set; }
        public static CChitietban chuyendoi(Chitietban c)
        {
            if (c == null) return null;
            CChitietban ct = new CChitietban
            {
                Masach = c.Masach,
                Maban = c.Maban,
                Soluong = c.Soluong,
                Tongtien = c.Tongtien,
            };
            QLThuvienContext db = new QLThuvienContext();
            Sach s = db.Saches.Find(ct.Masach);
            ct.Tensach = s.Tensach;
            ct.Dongia = s.Dongia;
            return ct;
        }
    }
}

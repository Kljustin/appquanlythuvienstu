using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.BansachGr
{
    public class CThemChitietban
    {
        public string Masach { get; set; } = null!;
        public string Maban { get; set; } = null!;
        public int Soluong { get; set; }
        public static Chitietban chuyendoi(CThemChitietban c)
        {
            if (c == null) return null;
            Chitietban ct = new Chitietban
            {
                Masach = c.Masach,
                Maban = c.Maban,
                Soluong = c.Soluong,
            };
            QLThuvienContext db = new QLThuvienContext();
            Sach s = db.Saches.Find(c.Masach);
            Loaisach ls = db.Loaisaches.Find(s.Maloaisach);
            double tong = 0;
            if(ls.Dangsach == true)
            {
                tong = c.Soluong * (double)s.Dongia;
            } 
            else
            {
                tong = (double)s.Dongia;
            }
            ct.Tongtien = tong;
            return ct;
        }
    }
}

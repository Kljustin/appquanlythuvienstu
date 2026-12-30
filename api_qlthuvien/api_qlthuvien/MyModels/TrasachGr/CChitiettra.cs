using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.TrasachGr
{
    public class CChitiettra
    {
        public string Matra { get; set; } = null!;
        public string Masach { get; set; } = null!;
        public string Tensach { get; set; } = null!;
        public int Soluong { get; set; }
        public DateTime Ngaytra { get; set; }
        public string Tinhtrangsach { get; set; } = null!;
        public bool Trangthai { get; set; }
        public bool Trangthaitra { get; set; }
        public static CChitiettra chuyendoi(Chitiettra c)
        {
            if (c == null) return null;
            CChitiettra ctt = new CChitiettra
            {
                Matra = c.Matra,
                Masach = c.Masach,
                Soluong = c.Soluong,
                Ngaytra = c.Ngaytra,
                Tinhtrangsach = c.Tinhtrangsach,
                Trangthai = c.Trangthai, 
                Trangthaitra = c.Trangthaitra,
            };
            QLThuvienContext db = new QLThuvienContext();
            Sach s = db.Saches.Find(ctt.Masach);
            ctt.Tensach = s.Tensach;
            return ctt;
        }
    }
}

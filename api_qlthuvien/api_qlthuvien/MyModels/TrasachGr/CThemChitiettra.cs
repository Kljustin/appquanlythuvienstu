using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.TrasachGr
{
    public class CThemChitiettra
    {
        public string Matra { get; set; } = null!;
        public string Masach { get; set; } = null!;
        public int Soluong { get; set; }
        public DateTime Ngaytra { get; set; }
        public string Tinhtrangsach { get; set; } = null!;
        public bool Trangthai { get; set; }
        public bool Trangthaitra { get; set; }
        public static Chitiettra chuyendoi(CThemChitiettra ct)
        {
            if (ct == null) return null;
            return new Chitiettra
            {
                Matra = ct.Matra,
                Masach = ct.Masach,
                Soluong = ct.Soluong,
                Ngaytra = ct.Ngaytra,
                Tinhtrangsach = ct.Tinhtrangsach,
                Trangthai = ct.Trangthai,
                Trangthaitra = ct.Trangthaitra
            };
        }
    }
}

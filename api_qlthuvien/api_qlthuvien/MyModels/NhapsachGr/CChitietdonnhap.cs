using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhapsachGr
{
    public class CChitietdonnhap
    {
        public string Masach { get; set; }
        public string Tensach { get; set; }
        public int Soluong { get; set; }
        public double Tongtien { get; set; }
        public static CChitietdonnhap chuyendoi(Chitietdonnhap ct)
        {
            if(ct != null)
            {
                CChitietdonnhap ctn = new CChitietdonnhap();
                ctn.Masach = ct.Masach;
                ctn.Soluong = ct.Soluong;
                ctn.Tongtien = ct.Tongtien;
                QLThuvienContext db = new QLThuvienContext();
                Sach s = db.Saches.Find(ctn.Masach);
                ctn.Tensach = s.Tensach;
                return ctn;
            }
            return null;
        }
    }
}

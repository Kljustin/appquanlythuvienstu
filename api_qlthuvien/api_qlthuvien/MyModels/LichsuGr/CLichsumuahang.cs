using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.LichsuGr
{
    public class CLichsumuahang
    {
        public DateTime Ngaymua { get; set; }
        public string Ngaymuaview
        {
            get
            {
                return Ngaymua.ToShortDateString();
            }
        }
        public string Tensach { get; set; } = null!;
        public int Soluong { get; set; }
        public double Thanhtien { get; set; }
        public bool Trthaitt { get; set; }
        public string Tenloaisach { get; set; } = null!;
        public bool Dangsach { get; set; }
        public string? Filesach { get; set; }
        public static CLichsumuahang chuyendoi(Lichsumuahang l)
        {
            if (l == null) return null;
            CLichsumuahang lsmh = new CLichsumuahang();
            lsmh.Ngaymua = l.Ngaymua;
            QLThuvienContext db = new QLThuvienContext();
            Bansach b = db.Bansaches.Find(l.Maban);
            Chitietban ctb = db.Chitietbans.Where(t => t.Maban == l.Maban).FirstOrDefault();
            Sach s = db.Saches.Find(ctb.Masach);
            Loaisach lss = db.Loaisaches.Find(s.Maloaisach);
            lsmh.Tensach = s.Tensach;
            lsmh.Soluong = ctb.Soluong;
            lsmh.Thanhtien = b.Thanhtien;
            lsmh.Trthaitt = b.Trthaitt;
            lsmh.Tenloaisach = lss.Tenloaisach;
            lsmh.Dangsach = lss.Dangsach;
            lsmh.Filesach = s.Filesach;
            return lsmh;
        }
    }
}

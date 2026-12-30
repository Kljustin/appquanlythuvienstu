using api_qlthuvien.Models;

namespace api_qlthuvien.MyModels.NhacungcapGr
{
    public class CThemNhacungcap
    {
        public string Tenncc { get; set; } = null!;
        public double Kinhphi { get; set; }
        public static Nhacungcap chuyendoi(CThemNhacungcap c)
        {
            if (c == null) return null;
            Nhacungcap ncc = new Nhacungcap();
            ncc.Tenncc = c.Tenncc;
            ncc.Kinhphi = c.Kinhphi;
            QLThuvienContext db = new QLThuvienContext();
            int count = 1;
            string ma = "cc" + count;
            bool flag = false;
            do
            {
                if (db.Nhacungcaps.Find(ma) == null)
                {
                    ncc.Mancc = ma;
                    flag = true;
                }
                else
                {
                    count++;
                    ma = "cc" + count;
                }
            } while (flag == false);
            return ncc;
        }
    }
}

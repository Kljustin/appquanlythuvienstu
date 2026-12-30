using api_qlthuvien.Models;
using System;

namespace api_qlthuvien.MyModels.NhaxuatbanGr
{
    public class CNhaxuatban
    {
        public string Manxb { get; set; } = null!;
        public string Tennxb { get; set; } = null!;
        public int Soluongsachcuon
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Loaisach> lks = db.Loaisaches.Where(t => t.Dangsach == true).ToList();
                int sosach = 0;
                foreach (Loaisach l in lks)
                {
                    int sol = db.Saches.Where(t => t.Maloaisach == l.Maloaisach && t.Manxb == Manxb).Count();
                    sosach += sol;
                }
                return sosach;
            }
        }
        public int Soluongsachfile
        {
            get
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Loaisach> lks = db.Loaisaches.Where(t => t.Dangsach == false).ToList();
                int sosach = 0;
                foreach (Loaisach l in lks)
                {
                    int sol = db.Saches.Where(t => t.Maloaisach == l.Maloaisach && t.Manxb == Manxb).Count();
                    sosach += sol;
                }
                return sosach;
            }
        }
        public static CNhaxuatban chuyendoi(Nhaxuatban n)
        {
            if (n != null)
            {
                return new CNhaxuatban
                {
                    Manxb = n.Manxb,
                    Tennxb = n.Tennxb,
                };
            }
            return null;
        }
    }
}

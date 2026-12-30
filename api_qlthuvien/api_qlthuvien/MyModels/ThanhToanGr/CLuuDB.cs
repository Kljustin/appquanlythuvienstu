using api_qlthuvien.Models;
using api_qlthuvien.MyModels.BansachGr;
using System;

namespace api_qlthuvien.MyModels.ThanhToanGr
{
    public class CLuuDB
    {
        public static void LuuDonMuaVNPay(string ls, CMuahang c)
        {
            QLThuvienContext db = new QLThuvienContext();
            Lichsumuahang lsmh = new Lichsumuahang();
            CThemBansach ctbs = new CThemBansach();
            ctbs.Mapttt = "pt2";
            ctbs.Ghichu = "";
            Bansach b = CThemBansach.chuyendoi(ctbs);
            b.Thanhtien = (double)c.dongia;
            b.Trthaitt = true;
            CThemChitietban ctctb = new CThemChitietban();
            ctctb.Maban = b.Maban;
            ctctb.Masach = c.masach;
            ctctb.Soluong = 0;
            Chitietban ctb = CThemChitietban.chuyendoi(ctctb);
            lsmh.Maban = b.Maban;
            lsmh.Mand = c.mand;
            lsmh.Mals = ls;
            lsmh.Ngaymua = DateTime.Now;
            db.Bansaches.Add(b);
            db.Chitietbans.Add(ctb);
            db.Lichsumuahangs.Add(lsmh);
            db.SaveChanges();
            return;
        }
        public static void XoaDonMuaVNPay(string ls)
        {
            QLThuvienContext db = new QLThuvienContext();
            Lichsumuahang l = db.Lichsumuahangs.Find(ls);
            Bansach b = db.Bansaches.Find(l.Maban);
            if (b == null) return;
            var ctb = db.Chitietbans.Where(t => t.Maban == l.Maban).ToList();
            if (ctb.Count != 0)
            {
                db.Chitietbans.RemoveRange(ctb);
            }
            db.Lichsumuahangs.Remove(l);
            db.Bansaches.Remove(b);
            db.SaveChanges();
            return;
        }
        public static void LuuDonMuaDatTruoc(QLThuvienContext db, string ls, CMuahangDT c)
        {
            //QLThuvienContext db = new QLThuvienContext();
            Lichsumuahang lsmh = new Lichsumuahang();
            CThemBansach ctbs = new CThemBansach();
            ctbs.Mapttt = "pt2";
            ctbs.Ghichu = "";
            Bansach b = CThemBansach.chuyendoi(ctbs);
            b.Thanhtien = (double)c.dongia*c.soluong;
            CThemChitietban ctctb = new CThemChitietban();
            ctctb.Maban = b.Maban;
            ctctb.Masach = c.masach;
            ctctb.Soluong = c.soluong;
            Chitietban ctb = CThemChitietban.chuyendoi(ctctb);
            lsmh.Maban = b.Maban;
            lsmh.Mand = c.mand;
            lsmh.Mals = ls;
            lsmh.Ngaymua = DateTime.Now;
            db.Bansaches.Add(b);
            db.Chitietbans.Add(ctb);
            db.Lichsumuahangs.Add(lsmh);
            db.SaveChanges();
            return;
        }
    }
}

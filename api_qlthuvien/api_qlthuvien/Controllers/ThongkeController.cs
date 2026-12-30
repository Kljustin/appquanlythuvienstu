using api_qlthuvien.Models;
using api_qlthuvien.MyModels.ThongkeGr;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ThongkeController : ControllerBase
    {
        [HttpGet("quahan")]
        public IActionResult thongkeQuahan()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CThongkequahan> ds = db.Chitietmuons.Where(t => t.Ngaytra.Date < DateTime.Today).
                    Select(t => CThongkequahan.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("dangmuon")]
        public IActionResult thongkeDangmuon()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CThongkemuon> ds = db.Chitietmuons.Where(t => t.Trangthai == false).
                    Select(t => CThongkemuon.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("datra")]
        public IActionResult thongkeDatra()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CThongketra> ds = db.Chitietmuons.Where(t => t.Trangthai == true).
                    Select(t => CThongketra.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("cannhap")]
        public IActionResult thongkeCannhap()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CThongkenhap> ds = db.Saches.Where(t => t.Trangthai == false)
                    .Select(t => CThongkenhap.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("soluongtong")]
        public IActionResult laysoluongThongke()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CThongkequahan> tkqh = db.Chitietmuons.Where(t => t.Ngaytra.Date < DateTime.Today).
                    Select(t => CThongkequahan.chuyendoi(t)).ToList();
                List<CThongkemuon> tkm = db.Chitietmuons.Where(t => t.Trangthai == false).
                    Select(t => CThongkemuon.chuyendoi(t)).ToList();
                List<CThongkenhap> tkn = db.Saches.Where(t => t.Trangthai == false)
                    .Select(t => CThongkenhap.chuyendoi(t)).ToList();
                List<CThongketra> tkt = db.Chitietmuons.Where(t => t.Trangthai == true).
                    Select(t => CThongketra.chuyendoi(t)).ToList();
                int soluongmuon = tkm.Count;
                int soluongquahan = tkqh.Count;
                int soluongnhap = tkn.Count;
                int soluongtra = tkt.Count;
                return Ok(new
                {
                    muon = soluongmuon,
                    quahan = soluongquahan,
                    nhap = soluongnhap,
                    tra = soluongtra
                });
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("thongkedttrongngay")]
        public IActionResult thongkeDoanhthutrongngay()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CThongkedoanhthu> ds = db.Bansaches.Where(t => t.Ngayban.Date == DateTime.Today &&
                t.Trthaitt == true)
                    .Select(t => CThongkedoanhthu.chuyendoi(t)).ToList();
                double tongdoanhthu = 0;
                foreach (CThongkedoanhthu c in ds)
                {
                    tongdoanhthu += c.Thanhtien;
                }
                return Ok(new { danhsach = ds, tongthu = tongdoanhthu });
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("thongkedttheongay")]
        public IActionResult thongkeDoanhthutheongay(DateTime d)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CThongkedoanhthu> ds = db.Bansaches.Where(t => t.Ngayban.Date == d.Date &&
                t.Trthaitt == true)
                    .Select(t => CThongkedoanhthu.chuyendoi(t)).ToList();
                double tongdoanhthu = 0;
                foreach (CThongkedoanhthu c in ds)
                {
                    tongdoanhthu += c.Thanhtien;
                }
                return Ok(new { danhsach = ds, tongthu = tongdoanhthu });
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("thongkedttheothang")]
        public IActionResult thongkeDoanhthutheothang(int thang, int nam)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CThongkedoanhthu> ds = db.Bansaches
                    .Where(t => t.Ngayban.Year == nam && t.Ngayban.Month == thang && t.Trthaitt == true)
                    .Select(t => CThongkedoanhthu.chuyendoi(t)).ToList();
                double tongdoanhthu = 0;
                foreach (CThongkedoanhthu c in ds)
                {
                    tongdoanhthu += c.Thanhtien;
                }
                return Ok(new { danhsach = ds, tongthu = tongdoanhthu });
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("thongkedttheonam")]
        public IActionResult thongkeDoanhthutheonam(int nam)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CThongkedoanhthu> ds = db.Bansaches
                    .Where(t => t.Ngayban.Year == nam && t.Trthaitt == true)
                    .Select(t => CThongkedoanhthu.chuyendoi(t)).ToList();
                double tongdoanhthu = 0;
                foreach (CThongkedoanhthu c in ds)
                {
                    tongdoanhthu += c.Thanhtien;
                }
                return Ok(new { danhsach = ds, tongthu = tongdoanhthu });
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

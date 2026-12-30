using api_qlthuvien.Models;
using api_qlthuvien.MyModels.NhacungcapGr;
using api_qlthuvien.MyModels.NhapsachGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NhapsachController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSDonnhap()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CNhapsach> ds = db.Nhapsaches.Select(t => CNhapsach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        [Authorize(Roles = "admin")]
        public IActionResult themDonnhap(CThemNhapsach n)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Nhapsaches.Add(CThemNhapsach.chuyendoi(n));
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpDelete("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaDonnhap(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nhapsach n = db.Nhapsaches.Find(ma);
                if (n == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                else
                {
                    var ctdon = db.Chitietdonnhaps.Where(t => t.Manhap == ma).ToList();
                    if (ctdon.Count != 0)
                    {
                        db.Chitietdonnhaps.RemoveRange(ctdon);
                    }
                }
                string manhap = ma;
                string mancc = n.Mancc;
                db.Nhapsaches.Remove(n);
                db.SaveChanges();
                CCapnhatthanhtien.Capnhat(manhap);
                CCapnhatkinhphi.Capnhat(mancc);
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi hệ thống!");
            }
        }
        [HttpGet("xemchitiet/{ma}")]
        public IActionResult getDonnhap(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CNhapsach dn = CNhapsach.chuyendoi(db.Nhapsaches.Find(ma));
                if (dn == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(dn);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("chitiet/{ma}")]
        public IActionResult getDSCTDonnhap(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CChitietdonnhap> ds = db.Chitietdonnhaps.Where(t => t.Manhap == ma)
                    .Select(t => CChitietdonnhap.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("themchitiet")]
        [Authorize(Roles = "admin")]
        public IActionResult themCTDonnhap(CThemChitietdonnhap ct)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Chitietdonnhaps.Add(CThemChitietdonnhap.chuyendoi(ct));
                db.SaveChanges();
                CCapnhatthanhtien.Capnhat(ct.Manhap);
                Nhapsach n = db.Nhapsaches.Find(ct.Manhap);
                CCapnhatkinhphi.Capnhat(n.Mancc);
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpDelete("xoachitiet/{manhap}/{masach}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaCTDonnhap(string manhap, string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Chitietdonnhap ct = db.Chitietdonnhaps.Where(t => t.Manhap == manhap && t.Masach == masach)
                    .FirstOrDefault();
                if (ct == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                db.Chitietdonnhaps.Remove(ct);
                db.SaveChanges();
                CCapnhatthanhtien.Capnhat(manhap);
                Nhapsach n = db.Nhapsaches.Find(manhap);
                CCapnhatkinhphi.Capnhat(n.Mancc);
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi hệ thống!");
            }
        }
        [HttpPut("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult suaDonnhap(string ma, string ghichu)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nhapsach n = db.Nhapsaches.Find(ma);
                if (n == null) return NotFound("Không tìm thấy đối tượng cần sửa!");
                n.Ghichu = ghichu;
                db.SaveChanges();
                return Ok("Sửa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi sửa, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpGet("timkiem/{date}")]
        public IActionResult timkiemDN(DateTime date)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CNhapsach> ns = db.Nhapsaches.Where(t => t.Ngaynhap.Date == date)
                    .Select(t=>CNhapsach.chuyendoi(t)).ToList();
                return Ok(ns);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

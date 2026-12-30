using api_qlthuvien.Models;
using api_qlthuvien.MyModels.KesachGr;
using api_qlthuvien.MyModels.SachGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class KesachController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSKesach()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CKesach> ds = db.Kesaches.Select(t=>CKesach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        [Authorize(Roles = "admin")]
        public IActionResult themKesach(CThemKesach k)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Kesaches.Add(CThemKesach.chuyendoi(k));
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpGet("chitietxoa/{ma}")]
        public IActionResult ctxoaKesach(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CXoaKesach k = CXoaKesach.chuyendoi(db.Kesaches.Find(ma));
                return Ok(k);
            }
            catch
            {
                return BadRequest("Lỗi không tìm thấy đối tượng!");
            }
        }
        [HttpDelete("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaKesach(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Kesach ks = db.Kesaches.Find(ma);
                if (ks == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                else
                {
                    db.Kesaches.Remove(ks);
                    db.SaveChanges();
                }
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi hệ thống!");
            }
        }
        [HttpGet("{makesach}")]
        public IActionResult getKesach(string makesach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CKesach k = CKesach.chuyendoi(db.Kesaches.Find(makesach));
                if (k == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(k);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("sachtheokesach/{makesach}")]
        public IActionResult getSachtheoks(string makesach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CSachHH> ds = db.Saches.Where(t => t.Makesach == makesach && t.Congkhai == true)
                    .Select(t => CSachHH.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

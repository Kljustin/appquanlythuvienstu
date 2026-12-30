using api_qlthuvien.Models;
using api_qlthuvien.MyModels.LoaisachGr;
using api_qlthuvien.MyModels.SachGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoaisachController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSLoaisach()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CLoaisach> ds = db.Loaisaches.Select(t=>CLoaisach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        [Authorize(Roles = "admin")]
        public IActionResult themLoaisach(CThemLoaisach ls)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Loaisaches.Add(CThemLoaisach.chuyendoi(ls));
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpGet("chitietxoa/{ma}")]
        public IActionResult ctxoaLoaisach(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CXoaLoaisach ls = CXoaLoaisach.chuyendoi(db.Loaisaches.Find(ma));
                return Ok(ls);
            }
            catch
            {
                return BadRequest("Lỗi không tìm thấy đối tượng!");
            }
        }
        [HttpDelete("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaLoaisach(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Loaisach t = db.Loaisaches.Find(ma);
                if (t == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                else
                {
                    db.Loaisaches.Remove(t);
                    db.SaveChanges();
                }
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi hệ thống!");
            }
        }
        [HttpGet("sachtheoloai/{maloaisach}")]
        public IActionResult getSachtheoloai(string maloaisach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CSach> ds = db.Saches.Where(t => t.Maloaisach == maloaisach)
                    .Select(t => CSach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest();
            }
        }
    }
}

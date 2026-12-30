using api_qlthuvien.Models;
using api_qlthuvien.MyModels.NhaxuatbanGr;
using api_qlthuvien.MyModels.SachGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NhaxuatbanController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSNhaxuatban()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CNhaxuatban> ds = db.Nhaxuatbans.Select(t => CNhaxuatban.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        [Authorize(Roles = "admin")]
        public IActionResult themNhaxuatban(CThemNhaxuatban n)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Nhaxuatbans.Add(CThemNhaxuatban.chuyendoi(n));
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpGet("chitietxoa/{ma}")]
        public IActionResult ctxoaNhaxuatban(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CXoaNhaxuatban n = CXoaNhaxuatban.chuyendoi(db.Nhaxuatbans.Find(ma));
                return Ok(n);
            }
            catch
            {
                return BadRequest("Lỗi không tìm thấy đối tượng!");
            }
        }
        [HttpDelete("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaNhaxuatban(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nhaxuatban n = db.Nhaxuatbans.Find(ma);
                if (n == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                else
                {
                    db.Nhaxuatbans.Remove(n);
                    db.SaveChanges();
                }
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi hệ thống!");
            }
        }
        [HttpGet("{manxb}")]
        public IActionResult getNhaxuatban(string manxb)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CNhaxuatban nxb = CNhaxuatban.chuyendoi(db.Nhaxuatbans.Find(manxb));
                if (nxb == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(nxb);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("sachtheonhaxuatban/{manxb}")]
        public IActionResult getSachtheonxb(string manxb)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CSachHH> ds = db.Saches.Where(t => t.Manxb == manxb && t.Congkhai == true)
                    .Select(t => CSachHH.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPut("{manxb}")]
        [Authorize(Roles = "admin")]
        public IActionResult suaNhaxuatban(string manxb, CThemNhaxuatban tnxb)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nhaxuatban n = db.Nhaxuatbans.Find(manxb);
                if (n == null) return NotFound("Không tồn tại đối tượng!");
                n.Tennxb = tnxb.Tennxb;
                db.SaveChanges();
                return Ok("Sửa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi sửa, vui lòng kiểm tra dữ liệu hoặc hệ thống!");
            }
        }
    }
}

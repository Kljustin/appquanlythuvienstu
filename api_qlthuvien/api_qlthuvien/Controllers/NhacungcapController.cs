using api_qlthuvien.Models;
using api_qlthuvien.MyModels.NhacungcapGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NhacungcapController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSNhacungcap()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CNhacungcap> ds = db.Nhacungcaps.Select(t => CNhacungcap.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        [Authorize(Roles = "admin")]
        public IActionResult themNhacungcap(CThemNhacungcap c)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Nhacungcaps.Add(CThemNhacungcap.chuyendoi(c));
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpGet("chitietxoa/{ma}")]
        public IActionResult ctxoaNhacungcap(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CXoaNhacungcap ncc = CXoaNhacungcap.chuyendoi(db.Nhacungcaps.Find(ma));
                return Ok(ncc);
            }
            catch
            {
                return BadRequest("Lỗi không tìm thấy đối tượng!");
            }
        }
        [HttpDelete("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaNhacungcap(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nhacungcap ncc = db.Nhacungcaps.Find(ma);
                if (ncc == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                else
                {
                    db.Nhacungcaps.Remove(ncc);
                    db.SaveChanges();
                }
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi hệ thống!");
            }
        }
        [HttpPut("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult suaNhacungcap(string ma, CThemNhacungcap c)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nhacungcap ncc = db.Nhacungcaps.Find(ma);
                if (ncc == null) return NotFound("Không tìm thấy đối tượng cần sửa!");
                else
                {
                    ncc.Tenncc = c.Tenncc;
                    ncc.Kinhphi = c.Kinhphi;
                    db.SaveChanges();
                }
                return Ok("Sửa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi sửa, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpGet("timkiem")]
        public IActionResult timkiemNhacungcap(string tenncc)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CNhacungcap> ds = db.Nhacungcaps.Where(t=>t.Tenncc.Contains(tenncc))
                                                     .Select(t=>CNhacungcap.chuyendoi(t))
                                                     .ToList();
                if (ds == null) return NotFound("Không tìm thấy kết quả!");
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("chitiet/{ma}")]
        public IActionResult ctietNhacungcap(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CNhacungcap ncc = CNhacungcap.chuyendoi(db.Nhacungcaps.Find(ma));
                if (ncc == null) return NotFound("Không tìm thấy!");
                return Ok(ncc);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

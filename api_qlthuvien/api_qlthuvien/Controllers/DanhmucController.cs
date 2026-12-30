using api_qlthuvien.Models;
using api_qlthuvien.MyModels.DanhmucGr;
using api_qlthuvien.MyModels.SachGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DanhmucController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSDanhmuc()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CDanhmuc> ds = db.Danhmucs.Select(t => CDanhmuc.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("{madm}")]
        public IActionResult getDanhmuc(string madm)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CDanhmuc dm = CDanhmuc.chuyendoi(db.Danhmucs.Find(madm));
                if (dm == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(dm);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        [Authorize(Roles = "admin")]
        public IActionResult themDanhmuc(CThemDanhmuc dm)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Danhmucs.Add(CThemDanhmuc.chuyendoi(dm));
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpGet("chitietxoa/{ma}")]
        public IActionResult ctxoaDanhmuc(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CXoaDanhmuc dm = CXoaDanhmuc.chuyendoi(db.Danhmucs.Find(ma));
                return Ok(dm);
            }
            catch
            {
                return BadRequest("Lỗi không tìm thấy đối tượng!");
            }
        }
        [HttpDelete("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaDanhmuc(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Danhmuc dm = db.Danhmucs.Find(ma);
                if (dm == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                else
                {
                    db.Danhmucs.Remove(dm);
                    db.SaveChanges();
                }
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi hệ thống!");
            }
        }
        [HttpGet("timkiem")]
        public IActionResult timkiemDanhmuc(string tendm)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CDanhmuc> ds = db.Danhmucs.Where(t => t.Tendm.Contains(tendm))
                                                     .Select(t => CDanhmuc.chuyendoi(t))
                                                     .ToList();
                if (ds == null) return NotFound("Không tìm thấy kết quả!");
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("sachtheodanhmuc/{madm}")]
        public IActionResult getSachtheodm(string madm)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CSachHH> ds = db.Saches.Where(t => t.Madm == madm && t.Congkhai == true)
                    .Select(t => CSachHH.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPut("{madm}")]
        [Authorize(Roles = "admin")]
        public IActionResult suaDanhmuc(string madm, CThemDanhmuc tdm)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Danhmuc dm = db.Danhmucs.Find(madm);
                if (dm == null) return NotFound("Không tồn tại đối tượng!");
                dm.Tendm = tdm.Tendm;
                db.SaveChanges();
                return Ok("Sửa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi sửa, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        
    }
}

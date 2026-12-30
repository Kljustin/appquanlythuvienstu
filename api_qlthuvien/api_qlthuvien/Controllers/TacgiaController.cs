using api_qlthuvien.Models;
using api_qlthuvien.MyModels.SachGr;
using api_qlthuvien.MyModels.TacgiaGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TacgiaController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSTacgia()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CTacgia> ds = db.Tacgia
                    .Select(t => CTacgia.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        [Authorize(Roles = "admin")]
        public IActionResult themTacgia(CThemTacgia tg)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Tacgia.Add(CThemTacgia.chuyendoi(tg));
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpGet("chitietxoa/{ma}")]
        public IActionResult ctxoaTacgia(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CXoaTacgia tg = CXoaTacgia.chuyendoi(db.Tacgia.Find(ma));
                return Ok(tg);
            }
            catch
            {
                return BadRequest("Lỗi không tìm thấy đối tượng!");
            }
        }
        [HttpDelete("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaTacgia(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Tacgium t = db.Tacgia.Find(ma);
                if (t == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                else
                {
                    db.Tacgia.Remove(t);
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
        public IActionResult suaTacgia(string ma, CThemTacgia tg)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Tacgium t = db.Tacgia.Find(ma);
                if (t == null) return NotFound("Không tìm thấy đối tượng cần sửa!");
                else
                {
                    t.Tentg = tg.Tentg;
                    t.Namsinh = tg.Namsinh;
                    t.Thongtin = tg.Thongtin;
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
        public IActionResult timTacgia(string tentg)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CTacgia> ds = db.Tacgia.Where(t => t.Tentg.Contains(tentg))
                                            .Select(t => CTacgia.chuyendoi(t))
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
        public IActionResult ctietTacgia(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CTacgia tg = CTacgia.chuyendoi(db.Tacgia.Find(ma));
                if (tg == null) return NotFound("Không tìm thấy!");
                return Ok(tg);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("{matg}")]
        public IActionResult getTacgia(string matg)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CTacgia tg = CTacgia.chuyendoi(db.Tacgia.Find(matg));
                if (tg == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(tg);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("sachtheotacgia/{matg}")]
        public IActionResult getSachtheotg(string matg)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CSachHH> ds = db.Saches.Where(t=>t.Matg == matg && t.Congkhai == true)
                    .Select(t=>CSachHH.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

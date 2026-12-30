using api_qlthuvien.Models;
using api_qlthuvien.MyModels.HotroGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HotroController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSHotro()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CHotro> ds = db.Hotros.Select(t=>CHotro.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("danhsach/{mand}")]
        public IActionResult getDSHotrotheoND(string mand)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CHotro> ds = db.Hotros.Where(t=>t.Mand == mand)
                    .Select(t => CHotro.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("{maht}")]
        public IActionResult getHotro(string maht)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CHotro ch = CHotro.chuyendoi(db.Hotros.Find(maht));
                if (ch == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(ch);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        public IActionResult themHotro(CThemHotro h)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Hotros.Add(CThemHotro.chuyendoi(h));
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Thêm thất bại, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpPost("traloi")]
        [Authorize(Roles = "admin")]
        public IActionResult themCautrl(CHotroTraloi httl)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Hotro h = db.Hotros.Find(httl.Maht);
                if (h == null) return NotFound("Không tồn tại đối tượng!");
                h.Traloi = httl.Traloi;
                h.Ghichu = httl.Ghichu;
                h.Tinhtrang = httl.Tinhtrang;
                db.SaveChanges();
                return Ok("Duyệt và trả lời thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi trả lời, vui lòng kiểm tra dữ liệu hoặc hệ thống!");
            }
        }
        [HttpPost("huytraloi")]
        [Authorize(Roles = "admin")]
        public IActionResult huyHotro(string maht)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Hotro h = db.Hotros.Find(maht);
                if (h == null) return NotFound("Không tồn tại đối tượng!");
                h.Ghichu = "Câu hỏi bị hủy";
                db.SaveChanges();
                return Ok("Hủy câu hỏi thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi hủy, vui lòng kiểm tra dữ liệu hoặc hệ thống!");
            }
        }
    }
}

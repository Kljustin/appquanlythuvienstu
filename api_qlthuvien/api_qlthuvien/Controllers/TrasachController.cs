using api_qlthuvien.Models;
using api_qlthuvien.MyModels.TrasachGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TrasachController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSTrasach()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CTrasach> ds = db.Trasaches.Select(t=>CTrasach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("{matra}")]
        public IActionResult getTrasach(string matra)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CTrasach t = CTrasach.chuyendoi(db.Trasaches.Find(matra));
                if (t == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(t);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("chitiet/{matra}")]
        public IActionResult getDSCTTra(string matra)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CChitiettra> ct = db.Chitiettras.Where(t => t.Matra == matra).
                    Select(t => CChitiettra.chuyendoi(t)).ToList();
                return Ok(ct);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("ttsach/{matra}/{masach}")]
        [Authorize(Roles = "admin")]
        public IActionResult suaTTS(string matra, string masach, string tinhtrangsach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Chitiettra ct = db.Chitiettras.Where(t => t.Masach == masach && t.Matra == matra)
                    .FirstOrDefault();
                if (ct == null) return NotFound("Không tìm thấy đối tượng!");
                ct.Tinhtrangsach = tinhtrangsach;
                db.SaveChanges();
                return Ok("Thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi sửa, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
    }
}

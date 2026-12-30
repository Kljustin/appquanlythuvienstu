using api_qlthuvien.Models;
using api_qlthuvien.MyModels.SachGr;
using api_qlthuvien.MyModels.TrangchuGr;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TrangchuController : ControllerBase
    {
        [HttpGet("sach/{masach}")]
        public IActionResult getSach(string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CSachTC s = CSachTC.chuyendoi(db.Saches.Find(masach));
                if (s == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(s);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("timkiem/{ten}")]
        public IActionResult timkiemSach(string ten)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CSachHH> ds = db.Saches.Where(t => t.Congkhai == true && t.Tensach.Contains(ten))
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

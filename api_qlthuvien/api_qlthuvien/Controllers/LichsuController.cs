using api_qlthuvien.Models;
using api_qlthuvien.MyModels.LichsuGr;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LichsuController : ControllerBase
    {
        [HttpGet("{mand}")]
        public IActionResult getLichsumuahang(string mand)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CLichsumuahang> ds = db.Lichsumuahangs.Where(t=>t.Mand==mand)
                    .Select(t=> CLichsumuahang.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("loclichsumua")]
        public IActionResult locLichsumua(CTieuchiloc c)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CLichsumuahang> ds = db.Lichsumuahangs.Where(t => t.Mand == c.Mand
                && t.Ngaymua.Date >= c.Ngaybd.Date && t.Ngaymua.Date <= c.Ngaykt.Date)
                    .Select(t => CLichsumuahang.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

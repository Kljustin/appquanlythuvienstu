using api_qlthuvien.Models;
using api_qlthuvien.MyModels.PTTTGr;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PhthucthanhtoanController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSPhuongthucthanhtoan()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CPhuongthucthanhtoan> ds = db.Phuongthucthanhtoans.Select(t=>CPhuongthucthanhtoan.chuyendoi(t))
                    .ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

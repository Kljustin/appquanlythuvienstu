using api_qlthuvien.Models;
using api_qlthuvien.MyModels.BansachGr;
using api_qlthuvien.MyModels.MuonsachGr;
using api_qlthuvien.MyModels.NgdungGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TracuuController : ControllerBase
    {
        [HttpPost]
        public IActionResult tracuuSV(string mand)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                var dsmtv = db.Muonsaches
            .Where(m => m.Mand == mand 
            && db.Chitietmuons.Any(ct => ct.Mamuon == m.Mamuon && ct.Trangthai == false))
            .Select(t=>CMuonsach.chuyendoi(t))
            .ToList();
                var dsbtv = (from b in db.Bansaches
                             join ls in db.Lichsumuahangs on b.Maban equals ls.Maban
                             where ls.Mand == mand && b.Trthaitt == false
                             select CBansach.chuyendoi(b)).ToList();
                var nd = CNguoidung.chuyendoi(db.Nguoidungs.Find(mand));
                return Ok(new
                {
                    dsm = dsmtv,
                    dsb = dsbtv,
                    ndung = nd
                });
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

using api_qlthuvien.Models;
using api_qlthuvien.MyModels.BansachGr;
using api_qlthuvien.MyModels.EmailGr;
using api_qlthuvien.MyModels.HangdoiGr;
using api_qlthuvien.MyModels.ThanhToanGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Runtime.Intrinsics.Arm;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BansachController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSDonban()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CBansach> ds = db.Bansaches.Select(t => CBansach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        [Authorize(Roles = "admin")]
        public IActionResult themBansach(CThemBansach b)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Bansaches.Add(CThemBansach.chuyendoi(b));
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpDelete("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaDonban(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Bansach b = db.Bansaches.Find(ma);
                if (b == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                else
                {
                    var ctdon = db.Chitietbans.Where(t => t.Maban == ma).ToList();
                    if (ctdon.Count != 0)
                    {
                        db.Chitietbans.RemoveRange(ctdon);
                    }
                }
                string maban = ma;
                db.Bansaches.Remove(b);
                db.SaveChanges();
                CCapnhatthanhtien.Capnhat(maban);
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi, đơn mua từ phía người dùng hoặc lỗi hệ thống!");
            }
        }
        [HttpGet("xemchitiet/{ma}")]
        public IActionResult getDonban(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CBansach d = CBansach.chuyendoi(db.Bansaches.Find(ma));
                if (d == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(d);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("chitiet/{ma}")]
        public IActionResult getDSCTDonnhap(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CChitietban> ds = db.Chitietbans.Where(t => t.Maban == ma)
                    .Select(t => CChitietban.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("themchitiet")]
        [Authorize(Roles = "admin")]
        public IActionResult themCTDonban(CThemChitietban ct)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Chitietban ctb = db.Chitietbans.Where(t => t.Maban == ct.Maban && t.Masach == ct.Masach)
                    .FirstOrDefault();
                if (ctb != null) return NotFound("Sách đã tồn tại, vui lòng xóa dòng cũ để thêm lại!");
                Sach s = db.Saches.Find(ct.Masach);
                if (s.Soluong < ct.Soluong) return NotFound("Sách không đủ số lượng!");
                db.Chitietbans.Add(CThemChitietban.chuyendoi(ct));
                db.SaveChanges();
                CCapnhatthanhtien.Capnhat(ct.Maban);
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpDelete("xoachitiet/{maban}/{masach}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaCTDonban(string maban, string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Chitietban ct = db.Chitietbans.Where(t => t.Maban == maban && t.Masach == masach)
                    .FirstOrDefault();
                if (ct == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                db.Chitietbans.Remove(ct);
                db.SaveChanges();
                CCapnhatthanhtien.Capnhat(maban);
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi, đơn mua từ phía người dùng hoặc lỗi hệ thống!");
            }
        }
        [HttpPut("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult suaDonban(string ma, string ghichu)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Bansach n = db.Bansaches.Find(ma);
                if (n == null) return NotFound("Không tìm thấy đối tượng cần sửa!");
                n.Ghichu = ghichu;
                db.SaveChanges();
                return Ok("Sửa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi sửa, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpPost("dattruoc")]
        [Authorize(Roles = "ngdung")]
        public async Task<IActionResult> muaDattruoc(CMuahangDT c)
        {
            var sem = CHangdoi.GetLock(c.masach);
            await sem.WaitAsync();
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                var s = await db.Saches.FirstOrDefaultAsync(x => x.Masach == c.masach);
                //Sach s = db.Saches.Find(c.masach);
                if (s == null) return NotFound("Không tồn tại sách cần mua!");
                if (s.Soluong < c.soluong) return NotFound("Không đủ số lượng sách để mua!");
                string madon = Guid.NewGuid().ToString("N").Substring(0, 12);
                await using var transaction = await db.Database.BeginTransactionAsync();
                CLuuDB.LuuDonMuaDatTruoc(db, madon, c);
                await transaction.CommitAsync();

                Nguoidung nd = db.Nguoidungs.Find(c.mand);
                string noidung = $@"
                    <p>Chào bạn!</p>
                    <div style='text-align: justify'>Thư viện xin gửi bạn thông tin xác nhận sách đã đặt trước. 
                       </div><br/>
                    <table border='1' style='border-collapse: collapse; width: 100%;'>
                        <tbody>
                            <tr>
                                <th style='text-align: justify'>Tên sách</th>
                                <td>{s.Tensach}</td>
                            </tr>
                            <tr>
                                <th style='text-align: justify'>Số lượng</th>
                                <td>{c.soluong}</td>
                            </tr>
                            <tr>
                                <th style='text-align: justify'>Tổng tiền</th>
                                <td>{s.Dongia * c.soluong}</td>
                            </tr>
                        </tbody>
                    </table>
                    <p style='font-weight: bold;'>
                        Bạn nhớ đến thư viện để nhận sách và thanh toán nha!
                    </p>
                    <p>Cảm ơn bạn!</p>
                    ";
                await CPhuongthucEmail.guiMail(nd.Email, "Thư viện STU", noidung);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest("Lỗi");
            }
            finally
            {
                sem.Release();
            }
        }
        [HttpGet("timkiem/{date}")]
        public IActionResult timkiemDN(DateTime date)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CBansach> ns = db.Bansaches.Where(t => t.Ngayban.Date == date)
                    .Select(t => CBansach.chuyendoi(t)).ToList();
                return Ok(ns);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("xacnhantt/{maban}")]
        [Authorize(Roles = "admin")]
        public IActionResult xacnhanTt(string maban)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Bansach b = db.Bansaches.Find(maban);
                if (b == null) return NotFound("Không tồn tại đối tượng!");
                b.Trthaitt = true;
                db.SaveChanges();
                return Ok("Cập nhật thành công!");
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

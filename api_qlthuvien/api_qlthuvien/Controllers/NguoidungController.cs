using api_qlthuvien.Models;
using api_qlthuvien.MyModels.CAdmin;
using api_qlthuvien.MyModels.EmailGr;
using api_qlthuvien.MyModels.NgdungGr;
using api_qlthuvien.MyModels.TokenGr;
using BCrypt.Net;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Runtime.Intrinsics.Arm;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NguoidungController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSNguoidung()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Nguoidung> dstrc = db.Nguoidungs.ToList();
                foreach (Nguoidung nd in dstrc)
                {
                    if (nd.Ngayhhhv.HasValue)
                    {
                        if (nd.Ngayhhhv.Value.Date < DateTime.Now)
                        {
                            nd.Hoivien = false;
                        }
                    }
                }
                db.SaveChanges();
                List<CNguoidung> ds = db.Nguoidungs.Select(t => CNguoidung.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("loainguoidung")]
        public IActionResult getDSLoainguoidung()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CLoainguoidung> ds = db.Loainguoidungs.Select(t => CLoainguoidung.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("dangky")]
        public IActionResult dangkyTaikhoan(CNguoidungDK nd)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                db.Nguoidungs.Add(CNguoidungDK.chuyendoi(nd));
                db.SaveChanges();
                return Ok("Đăng ký thành công!");
            }
            catch
            {
                return BadRequest("Đăng ký thất bại! Tài khoản đã tồn tại!");
            }
        }
        [HttpPost("dangnhap")]
        public IActionResult dangnhapTaikhoan(CNguoidungDN dn)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nguoidung ndung = db.Nguoidungs.Find(dn.Mand);
                if (ndung == null) return NotFound("Đăng nhập thất bại! Sai tài khoản hoặc mật khẩu!");
                bool flag = BCrypt.Net.BCrypt.Verify(dn.Matkhau, ndung.Matkhau);
                if (flag == false) return NotFound("Đăng nhập thất bại! Sai tài khoản hoặc mật khẩu!");
                var tokenDN = CToken.TaoToken(ndung.Tennd, "ngdung");
                CNguoidungHT ndht = new CNguoidungHT
                {
                    Mand = ndung.Mand,
                    Tennd = ndung.Tennd,
                    Tokendn = tokenDN
                };
                return Ok(ndht);
            }
            catch
            {
                return BadRequest("Lỗi không đăng nhập được!");
            }
        }
        [HttpPost("dangnhapadmin")]
        public IActionResult dangNhapAdmin(CAdmin ad)
        {
            try
            {
                string chuoiten = "$2a$11$jHJsphgRHiOGyhA/0yhwL.8GRHyQbslI/2XtNcQ0xC2Wjjseixdgy";
                string chuoipass = "$2a$11$QoH.YU9jVnNqcumixMGQyOuF.xmNm/1vXRFpGP.7PlJzc7NjY1JEC";
                bool flagTDN = BCrypt.Net.BCrypt.Verify(ad.Tendn, chuoiten);
                bool flagMK = BCrypt.Net.BCrypt.Verify(ad.Matkhau, chuoipass);
                if (!flagTDN || !flagMK) return NotFound("Đăng nhập thất bại, sai tài khoản hoặc mật khẩu!");
                var tokenDN = CToken.TaoToken(ad.Tendn, "admin");
                return Ok(tokenDN);
            }
            catch
            {
                return BadRequest("Không thể truy cập!");
            }
        }
        [HttpGet("thongtin/{mand}")]
        [Authorize(Roles = "ngdung")]
        public IActionResult laythongtinNguoidung(string mand)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nguoidung n = db.Nguoidungs.Find(mand);
                CNguoidungHT nd = new CNguoidungHT();
                nd.Mand = mand;
                nd.Tennd = n.Tennd;
                return Ok(nd);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("doimatkhau")]
        [Authorize(Roles = "ngdung")]
        public IActionResult doiMatkhau(CNguoidungDLMK nd)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nguoidung n = db.Nguoidungs.Find(nd.Mand);
                bool flag = BCrypt.Net.BCrypt.Verify(nd.Matkhau, n.Matkhau);
                if (flag == false) return NotFound("Mật khẩu cũ không đúng!");
                n.Matkhau = BCrypt.Net.BCrypt.HashPassword(nd.Matkhaumoi);
                db.SaveChanges();
                return Ok("Thay đổi thành công!");
            }
            catch
            {
                return BadRequest("Lỗi không thể thay đổi mật khẩu!");
            }
        }
        [HttpGet("resetmatkhau/{mand}")]
        [Authorize(Roles = "admin")]
        public IActionResult resetMatkhau(string mand)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nguoidung n = db.Nguoidungs.Find(mand);
                if (n == null) return NotFound("Không tồn tại đối tượng!");
                n.Matkhau = BCrypt.Net.BCrypt.HashPassword(mand);
                db.SaveChanges();
                return Ok("Reset thành công!");
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("dangkyhv/{mand}")]
        [Authorize(Roles = "admin")]
        public IActionResult dangkyHoivien(string mand)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nguoidung n = db.Nguoidungs.Find(mand);
                if (n == null) return NotFound("Không tìm thấy đối tượng!");
                n.Hoivien = true;
                DateTime nghn = DateTime.Now;
                n.Ngaydkhv = nghn;
                n.Ngayhhhv = nghn.AddMonths(6);
                db.SaveChanges();
                return Ok("Đăng ký thành công!");
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("tontai/{mand}")]
        public IActionResult kiemTraTonTai(string mand)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                if (db.Nguoidungs.Find(mand) != null) return Ok(new { cothetao = false });
                return Ok(new { cothetao = true });
            }
            catch
            {
                return BadRequest();
            }
        }
        [HttpPost("dangnhapmail")]
        public async Task<IActionResult> dangnhapEmail(CEmailDK em)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nguoidung nd = db.Nguoidungs.Find(em.mand);
                if (nd != null)
                {
                    var tokenDN = CToken.TaoToken(nd.Tennd, "ngdung");
                    CNguoidungHT ndtv = new CNguoidungHT
                    {
                        Mand = nd.Mand,
                        Tennd = nd.Tennd,
                        Tokendn = tokenDN
                    };
                    return Ok(ndtv);
                }
                else
                {
                    CNguoidungDK ndm = new CNguoidungDK();
                    ndm.Mand = em.mand;
                    ndm.Tennd = em.tennd;
                    ndm.Email = em.mand + "@student.stu.edu.vn";
                    ndm.Matkhau = em.mand;
                    ndm.Maloai = "lnd1";
                    db.Nguoidungs.Add(CNguoidungDK.chuyendoi(ndm));
                    db.SaveChanges();
                    string mandmoi = em.mand;
                    string tenndmoi = em.tennd;
                    string noidung = $@"
                    <p>Chào bạn!</p>
                    <div style='text-align: justify'>Thư viện xin gửi bạn thông tin đã tự động đăng ký qua mail. 
                        <span style='color: red; font-weight: bold;'>
                            Vui lòng không cung cấp
                            thông tin này cho người ngoài để bào vệ tài khoản!
                        </span></div><br/>
                    <table border='1' style='border-collapse: collapse; width: 100%;'>
                        <tbody>
                            <tr>
                                <th style='text-align: justify'>Mã người dùng</th>
                                <td>{mandmoi}</td>
                            </tr>
                            <tr>
                                <th style='text-align: justify'>Tên người dùng</th>
                                <td>{tenndmoi}</td>
                            </tr>
                            <tr>
                                <th style='text-align: justify'>Mật khẩu</th>
                                <td>{mandmoi}</td>
                            </tr>
                        </tbody>
                    </table>
                    <p style='color: red; font-weight: bold;'>
                        Vui lòng đổi mật khẩu tại trang thông tin người dùng 
                        sau khi đăng nhập để bảo mật!
                    </p>
                    <p>Cảm ơn bạn!</p>
                    ";
                    await CPhuongthucEmail.guiMail(ndm.Email, "Chào mừng bạn đến với thư viện STU", noidung);

                    var tokenDN = CToken.TaoToken(ndm.Tennd, "ngdung");
                    CNguoidungHT ndtv = new CNguoidungHT { 
                        Mand = ndm.Mand,
                        Tennd = ndm.Tennd,
                        Tokendn = tokenDN
                    };
                    return Ok(ndtv);
                }
            }
            catch
            {
                return BadRequest();
            }
        }
    }
}

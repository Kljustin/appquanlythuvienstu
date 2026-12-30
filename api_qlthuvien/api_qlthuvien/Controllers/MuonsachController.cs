using api_qlthuvien.Models;
using api_qlthuvien.MyModels.EmailGr;
using api_qlthuvien.MyModels.HangdoiGr;
using api_qlthuvien.MyModels.MuonsachGr;

using api_qlthuvien.MyModels.TrasachGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MuonsachController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSMuonsach()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CMuonsach> ds = db.Muonsaches.Select(t => CMuonsach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        [Authorize(Roles = "admin")]
        public IActionResult themMuonsach(string mand)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Nguoidung ndung = db.Nguoidungs.Find(mand);
                if (ndung == null) return NotFound("Không tồn tại người dùng!");

                List<Muonsach> lms = db.Muonsaches.Where(t => t.Mand == mand).ToList();
                int demss = 0;
                if (lms != null)
                {
                    foreach (Muonsach mscu in lms)
                    {
                        List<Chitietmuon> ctmcu = db.Chitietmuons.Where(t => t.Mamuon == mscu.Mamuon)
                            .ToList();
                        foreach (Chitietmuon ctcu in ctmcu)
                        {
                            if (ctcu.Trangthai == false)
                            {
                                demss = demss + 1;
                            }
                        }
                    }
                    Loainguoidung lnd = db.Loainguoidungs.Find(ndung.Maloai);
                    if (demss >= lnd.Sosachtoida) return NotFound("Đã đạt giới hạn mượn sách, vui lòng trả để mượn sách mới!");
                }
                Muonsach m = new Muonsach();
                int count = 1;
                string ma = "ms" + count;
                bool flag = false;
                do
                {
                    if (db.Muonsaches.Find(ma) == null)
                    {
                        m.Mamuon = ma;
                        flag = true;
                    }
                    else
                    {
                        count++;
                        ma = "ms" + count;
                    }
                } while (flag == false);
                m.Ngaymuon = DateTime.Now;
                m.Ghichu = "";
                m.Mand = mand;
                db.Muonsaches.Add(m);

                Trasach tr = new Trasach();
                tr.Matra = ma;
                tr.Soluong = 0;
                db.Trasaches.Add(tr);

                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest();
            }
        }
        [HttpGet("{ma}")]
        public IActionResult layDonmuon(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CMuonsach d = CMuonsach.chuyendoi(db.Muonsaches.Find(ma));
                if (d == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(d);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("chitiet/{ma}")]
        public IActionResult laychitietmuon(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Chitietmuon> ctm = db.Chitietmuons.Where(t => t.Mamuon == ma).ToList();
                foreach (Chitietmuon c in ctm)
                {
                    if (c.Ngaytra.Date < DateTime.Now.Date)
                    {
                        c.Trangthaitra = false;
                        Chitiettra cttr = db.Chitiettras.Where(t => t.Matra == ma &&
                        t.Masach == c.Masach).FirstOrDefault();
                        cttr.Trangthaitra = false;
                    }
                }
                db.SaveChanges();
                List<CChitietmuon> ds = db.Chitietmuons.Where(t => t.Mamuon == ma)
                    .Select(t => CChitietmuon.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi không tìm thấy đối tượng!");
            }
        }
        [HttpPost("themchitiet")]
        [Authorize(Roles = "admin")]
        public IActionResult themChitietmuon(CThemChitietmuon ct)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();

                Muonsach ms = db.Muonsaches.Find(ct.Mamuon);
                if (ms == null) return NotFound("Không tồn tại đối tượng!");
                Nguoidung ndung = db.Nguoidungs.Find(ms.Mand);
                if (ndung == null) return NotFound("Không tồn tại người dùng!");
                List<Muonsach> lms = db.Muonsaches.Where(t => t.Mand == ndung.Mand).ToList();
                int demss = 0;
                if (lms != null)
                {
                    foreach (Muonsach mscu in lms)
                    {
                        List<Chitietmuon> ctmcu = db.Chitietmuons.Where(t => t.Mamuon == mscu.Mamuon)
                            .ToList();
                        foreach (Chitietmuon ctcu in ctmcu)
                        {
                            if (ctcu.Trangthai == false)
                            {
                                demss = demss + ctcu.Soluong;
                            }
                        }
                    }
                    Loainguoidung lnd = db.Loainguoidungs.Find(ndung.Maloai);
                    if (demss >= lnd.Sosachtoida) return NotFound("Đã đạt giới hạn mượn sách, vui lòng trả để mượn sách mới!");
                    if (ct.Soluong > lnd.Sosachtoida) return NotFound("Đã vượt giới hạn mượn sách!");
                }

                Chitietmuon ctmc = db.Chitietmuons.Where(t => t.Mamuon == ct.Mamuon && t.Masach == ct.Masach)
                   .FirstOrDefault();
                if (ctmc != null) return NotFound("Sách đã tồn tại, vui lòng xóa dòng cũ để thêm lại!");
                Sach s = db.Saches.Find(ct.Masach);
                if (s.Soluong < ct.Soluong) return NotFound("Sách không đủ số lượng!");
                s.Soluong = s.Soluong - ct.Soluong;
                Chitietmuon ctm = CThemChitietmuon.chuyendoi(ct);
                db.Chitietmuons.Add(ctm);
                CThemChitiettra ctt = new CThemChitiettra();
                ctt.Matra = ct.Mamuon;
                ctt.Masach = ct.Masach;
                ctt.Soluong = ct.Soluong;
                ctt.Ngaytra = ctm.Ngaytra;
                ctt.Tinhtrangsach = "";
                ctt.Trangthai = false;
                ctt.Trangthaitra = true;
                db.Chitiettras.Add(CThemChitiettra.chuyendoi(ctt));
                db.SaveChanges();
                CCapnhatsoluongtra.Capnhatsoluongdontra(ct.Mamuon);
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng kiểm tra dữ liệu hoặc hệ thống!");
            }
        }
        [HttpDelete("xoachitiet/{mamuon}/{masach}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoachitietDonmuon(string mamuon, string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Chitietmuon ct = db.Chitietmuons.Where(t => t.Mamuon == mamuon && t.Masach == masach)
                    .FirstOrDefault();
                if (ct == null) return NotFound("Không tìm thấy đối tượng cần thao tác!");
                Chitiettra ctt = db.Chitiettras.Where(t => t.Matra == mamuon && t.Masach == masach)
                    .FirstOrDefault();
                Sach s = db.Saches.Find(masach);
                s.Soluong = s.Soluong + ct.Soluong;
                db.Chitietmuons.Remove(ct);
                db.Chitiettras.Remove(ctt);
                db.SaveChanges();
                CCapnhatsoluongtra.Capnhatsoluongdontra(mamuon);
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi xóa, vui lòng kiểm tra dữ liệu hoặc hệ thống!");
            }
        }
        [HttpDelete("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaDonmuon(string ma)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Muonsach m = db.Muonsaches.Find(ma);
                Trasach tr = db.Trasaches.Find(ma);
                if (m == null) return NotFound("Không tìm thấy đối tượng cần xóa!");
                else
                {
                    var ctdon = db.Chitietmuons.Where(t => t.Mamuon == ma).ToList();
                    foreach (var ctt in ctdon)
                    {
                        Sach s = db.Saches.Find(ctt.Masach);
                        s.Soluong = s.Soluong + ctt.Soluong;
                    }
                    if (ctdon.Count != 0)
                    {
                        db.Chitietmuons.RemoveRange(ctdon);
                    }
                    var ctdontra = db.Chitiettras.Where(t => t.Matra == ma).ToList();
                    if (ctdontra.Count != 0)
                    {
                        db.Chitiettras.RemoveRange(ctdontra);
                    }
                }
                db.Muonsaches.Remove(m);
                db.Trasaches.Remove(tr);
                db.SaveChanges();
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi xóa, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpPut("{ma}")]
        [Authorize(Roles = "admin")]
        public IActionResult suaDonmuon(string ma, string ghichu)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Muonsach n = db.Muonsaches.Find(ma);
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
        [HttpGet("xacnhantra/{mamuon}/{masach}")]
        public IActionResult xacnhantraDon(string mamuon, string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Chitietmuon ctm = db.Chitietmuons.Where(t => t.Mamuon == mamuon &&
                t.Masach == masach).FirstOrDefault();
                Chitiettra ctt = db.Chitiettras.Where(t => t.Matra == mamuon &&
                t.Masach == masach).FirstOrDefault();
                ctm.Trangthai = true;
                ctt.Trangthai = true;
                Sach s = db.Saches.Find(masach);
                s.Soluong = s.Soluong + ctm.Soluong;
                db.SaveChanges();
                return Ok();
            }
            catch
            {
                return BadRequest();
            }
        }
        [HttpGet("giahan/{mamuon}/{masach}")]
        public IActionResult giahanDonmuon(string mamuon, string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Chitietmuon ctm = db.Chitietmuons.Where(t => t.Mamuon == mamuon &&
                t.Masach == masach).FirstOrDefault();
                if (ctm.Solangiahan == 2) return NotFound("Đã đạt số lần gia hạn tối đa!");
                if (ctm.Ngaytra.AddDays(2) < DateTime.Today) return NotFound("Đã qua hạn 2 ngày hơn, không thể gia hạn!");
                Chitiettra ctt = db.Chitiettras.Where(t => t.Matra == mamuon &&
                t.Masach == masach).FirstOrDefault();
                ctm.Ngaytra = ctm.Ngaytra.AddDays(6);
                ctm.Solangiahan++;
                ctt.Ngaytra = ctt.Ngaytra.AddDays(6);
                db.SaveChanges();
                return Ok("Gia hạn thành công");
            }
            catch
            {
                return BadRequest("Gia hạn thất bại, lỗi dữ liệu hoặc hệ thống!");
            }
        }
        [HttpGet("timkiem/{date}")]
        public IActionResult timkiemDN(DateTime date)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CMuonsach> ds = db.Muonsaches.Where(t => t.Ngaymuon.Date == date)
                    .Select(t => CMuonsach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("timkiemten")]
        public IActionResult timkiemDN(string mand)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CMuonsach> ds = db.Muonsaches.Where(t => t.Mand == mand)
                    .Select(t => CMuonsach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        //[HttpPost("muonsachonline")]
        //public IActionResult muonOnline(CMuononl mo)
        //{
        //    try
        //    {
        //        QLThuvienContext db = new QLThuvienContext();
        //        Nguoidung ndung = db.Nguoidungs.Find(mo.Mand);
        //        if (ndung == null) return NotFound("Không tồn tại người dùng!");

        //        List<Muonsach> lms = db.Muonsaches.Where(t => t.Mand == mo.Mand).ToList();
        //        int demss = 0;
        //        if (lms != null)
        //        {
        //            foreach (Muonsach mscu in lms)
        //            {
        //                List<Chitietmuon> ctmcu = db.Chitietmuons.Where(t => t.Mamuon == mscu.Mamuon)
        //                    .ToList();
        //                foreach (Chitietmuon ctcu in ctmcu)
        //                {
        //                    if (ctcu.Trangthai == false)
        //                    {
        //                        demss = demss + 1;
        //                    }
        //                }
        //            }
        //            Loainguoidung lnd = db.Loainguoidungs.Find(ndung.Maloai);
        //            if (demss >= lnd.Sosachtoida) return NotFound("Đã đạt giới hạn mượn sách, vui lòng trả để mượn sách mới!");
        //        }
        //        Muonsach m = new Muonsach();
        //        int count = 1;
        //        string ma = "ms" + count;
        //        bool flag = false;
        //        do
        //        {
        //            if (db.Muonsaches.Find(ma) == null)
        //            {
        //                m.Mamuon = ma;
        //                flag = true;
        //            }
        //            else
        //            {
        //                count++;
        //                ma = "ms" + count;
        //            }
        //        } while (flag == false);
        //        m.Ngaymuon = DateTime.Now;
        //        m.Ghichu = "";
        //        m.Mand = mo.Mand;
        //        db.Muonsaches.Add(m);

        //        Trasach tr = new Trasach();
        //        tr.Matra = ma;
        //        tr.Soluong = 0;
        //        db.Trasaches.Add(tr);

        //        Chitietmuon ctmc = db.Chitietmuons.Where(t => t.Mamuon == m.Mamuon && mo.Masach == mo.Masach)
        //           .FirstOrDefault();
        //        if (ctmc != null) return NotFound("Sách đã tồn tại, vui lòng xóa dòng cũ để thêm lại!");
        //        Sach s = db.Saches.Find(mo.Masach);
        //        if (s.Soluong < 1) return NotFound("Sách không đủ số lượng!");
        //        s.Soluong = s.Soluong - 1;
        //        Chitietmuon ctm = new Chitietmuon();
        //        ctm.Mamuon = m.Mamuon;
        //        ctm.Soluong = 1;
        //        ctm.Masach = mo.Masach;
        //        DateTime ngaytra = DateTime.Now;
        //        ctm.Ngaytra = ngaytra.AddDays(7);
        //        ctm.Trangthai = false;
        //        ctm.Trangthaitra = true;
        //        ctm.Solangiahan = 0;
        //        db.Chitietmuons.Add(ctm);
        //        CThemChitiettra ctt = new CThemChitiettra();
        //        ctt.Matra = ctm.Mamuon;
        //        ctt.Masach = mo.Masach;
        //        ctt.Soluong = ctm.Soluong;
        //        ctt.Ngaytra = ctm.Ngaytra;
        //        ctt.Tinhtrangsach = "";
        //        ctt.Trangthai = false;
        //        ctt.Trangthaitra = true;
        //        db.Chitiettras.Add(CThemChitiettra.chuyendoi(ctt));
        //        db.SaveChanges();
        //        CCapnhatsoluongtra.Capnhatsoluongdontra(ctm.Mamuon);

        //        db.SaveChanges();
        //        return Ok();
        //    }
        //    catch
        //    {
        //        return BadRequest();
        //    }
        //}
        [HttpPost("muonsachonline")]
        [Authorize(Roles = "ngdung")]
        public async Task<IActionResult> muonOnline(CMuononl mo)
        {
            var sem = CHangdoimuon.GetLock(mo.Masach);
            await sem.WaitAsync();
            try
            {
                await using var db = new QLThuvienContext();
                Nguoidung ndung = db.Nguoidungs.Find(mo.Mand);
                if (ndung == null) return NotFound("Không tồn tại người dùng!");

                List<Muonsach> lms = db.Muonsaches.Where(t => t.Mand == mo.Mand).ToList();
                int demss = 0;
                if (lms != null)
                {
                    foreach (Muonsach mscu in lms)
                    {
                        List<Chitietmuon> ctmcu = db.Chitietmuons.Where(t => t.Mamuon == mscu.Mamuon)
                            .ToList();
                        foreach (Chitietmuon ctcu in ctmcu)
                        {
                            if (ctcu.Trangthai == false)
                            {
                                demss = demss + 1;
                            }
                        }
                    }
                    Loainguoidung lnd = db.Loainguoidungs.Find(ndung.Maloai);
                    if (demss >= lnd.Sosachtoida) return NotFound("Đã đạt giới hạn mượn sách, vui lòng trả để mượn sách mới!");
                }

                await using var transaction = await db.Database.BeginTransactionAsync();

                Muonsach m = new Muonsach();
                int count = 1;
                string ma = "ms" + count;
                bool flag = false;
                do
                {
                    if (db.Muonsaches.Find(ma) == null)
                    {
                        m.Mamuon = ma;
                        flag = true;
                    }
                    else
                    {
                        count++;
                        ma = "ms" + count;
                    }
                } while (flag == false);
                m.Ngaymuon = DateTime.Now;
                m.Ghichu = "";
                m.Mand = mo.Mand;
                db.Muonsaches.Add(m);

                Trasach tr = new Trasach();
                tr.Matra = ma;
                tr.Soluong = 0;
                db.Trasaches.Add(tr);

                Chitietmuon ctmc = db.Chitietmuons.Where(t => t.Mamuon == m.Mamuon && t.Masach == mo.Masach)
                   .FirstOrDefault();
                if (ctmc != null) return NotFound("Sách đã tồn tại, vui lòng xóa dòng cũ để thêm lại!");
                Sach s = db.Saches.Find(mo.Masach);
                if (s.Soluong < 1) return NotFound("Sách không đủ số lượng!");
                s.Soluong = s.Soluong - 1;
                Chitietmuon ctm = new Chitietmuon();
                ctm.Mamuon = m.Mamuon;
                ctm.Soluong = 1;
                ctm.Masach = mo.Masach;
                DateTime ngaytra = DateTime.Now;
                ctm.Ngaytra = ngaytra.AddDays(7);
                ctm.Trangthai = false;
                ctm.Trangthaitra = true;
                ctm.Solangiahan = 0;
                db.Chitietmuons.Add(ctm);
                CThemChitiettra ctt = new CThemChitiettra();
                ctt.Matra = ctm.Mamuon;
                ctt.Masach = mo.Masach;
                ctt.Soluong = ctm.Soluong;
                ctt.Ngaytra = ctm.Ngaytra;
                ctt.Tinhtrangsach = "";
                ctt.Trangthai = false;
                ctt.Trangthaitra = true;
                db.Chitiettras.Add(CThemChitiettra.chuyendoi(ctt));
                db.SaveChanges();
                CCapnhatsoluongtra.Capnhatsoluongdontratruyendb(db, ctm.Mamuon);

                await transaction.CommitAsync();

                string noidung = $@"
                    <p>Chào bạn!</p>
                    <div style='text-align: justify'>Thư viện xin gửi bạn thông tin xác nhận sách đã lên đơn mượn trước. 
                       </div><br/>
                    <table border='1' style='border-collapse: collapse; width: 100%;'>
                        <tbody>
                            <tr>
                                <th style='text-align: justify'>Tên sách</th>
                                <td>{s.Tensach}</td>
                            </tr>
                            <tr>
                                <th style='text-align: justify'>Ngày trả</th>
                                <td>{ctm.Ngaytra.ToShortDateString()}</td>
                            </tr>
                        </tbody>
                    </table>
                    <p style='font-weight: bold;'>
                        Bạn nhớ đến thư viện để nhận sách và lưu ý ngày trả nha!
                    </p>
                    <p>Cảm ơn bạn!</p>
                    ";
                await CPhuongthucEmail.guiMail(ndung.Email, "Thư viện STU", noidung);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest();
            }
            finally
            {
                sem.Release();
            }
        }
        [HttpGet("lichsumuon/{mand}")]
        public IActionResult getLSM(string mand)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Muonsach> dsm = db.Muonsaches.Where(t => t.Mand == mand).ToList();
                List<CLichsumuon> ds = new List<CLichsumuon>();
                foreach (Muonsach m in dsm)
                {
                    List<Chitietmuon> ctm = db.Chitietmuons.Where(t => t.Mamuon == m.Mamuon).ToList();
                    foreach (Chitietmuon c in ctm)
                    {
                        ds.Add(CLichsumuon.chuyendoi(c));
                    }
                }
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("lichsumuon/loclichsumuon")]
        public IActionResult locLichsumuon(CLoclichsumuon cl)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Muonsach> dsm = db.Muonsaches.Where(t => t.Mand == cl.Mand && t.Ngaymuon.Date >= cl.Ngaybd.Date
                && t.Ngaymuon.Date <= cl.Ngaykt.Date).ToList();
                List<CLichsumuon> ds = new List<CLichsumuon>();
                foreach (Muonsach m in dsm)
                {
                    List<Chitietmuon> ctm = db.Chitietmuons.Where(t => t.Mamuon == m.Mamuon).ToList();
                    foreach (Chitietmuon c in ctm)
                    {
                        ds.Add(CLichsumuon.chuyendoi(c));
                    }
                }
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("locdsmuon")]
        public IActionResult locDSMuon(CLocMuonsach c)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CMuonsach> ds = db.Muonsaches
                    .Where(t => t.Ngaymuon.Date >= c.Ngaybd.Date && t.Ngaymuon.Date <= c.Ngaykt.Date)
                    .Select(t => CMuonsach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

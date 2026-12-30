using api_qlthuvien.Models;
using api_qlthuvien.MyModels.PhuongThucFile;
using api_qlthuvien.MyModels.QuangcaoGr;
using api_qlthuvien.MyModels.SachGr;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class QuangcaoController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSQuangcao()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CQuangcao> ds = db.Quangcaos.Select(t => CQuangcao.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("{maqc}")]
        public IActionResult getQuangcao(string maqc)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CQuangcao qc = CQuangcao.chuyendoi(db.Quangcaos.Find(maqc));
                if (qc == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(qc);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("chitietsach/{maqc}")]
        public IActionResult getDSSachqc(string maqc)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Chitietqc> dsqc = db.Chitietqcs.Where(t => t.Maqc == maqc).ToList();
                List<CSach> ds = new List<CSach>();
                foreach (Chitietqc c in dsqc)
                {
                    CSach cs = CSach.chuyendoi(db.Saches.Find(c.Masach));
                    if (cs != null) ds.Add(cs);
                }
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("themsach")]
        public IActionResult themsachQC(string maqc, string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                if (db.Chitietqcs.Where(t => t.Maqc == maqc && t.Masach == masach).Count() > 0)
                    return NotFound("Sách đã tồn tại, vui lòng chọn sách khác!");
                Chitietqc ct = new Chitietqc
                {
                    Maqc = maqc,
                    Masach = masach,
                    Ghichu = ""
                };
                db.Chitietqcs.Add(ct);
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng kiểm tra dữ liệu hoặc hệ thống");
            }
        }
        [HttpDelete("xoasach/{maqc}/{masach}")]
        public IActionResult xoasachQC(string maqc, string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Chitietqc ct = db.Chitietqcs.Where(t=>t.Maqc == maqc && t.Masach == masach)
                    .FirstOrDefault();
                if (ct == null) return NotFound("Không tồn tại đối tượng!");
                db.Chitietqcs.Remove(ct);
                db.SaveChanges();
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi xóa, vui lòng kiểm tra dữ liệu hoặc hệ thống!");
            }
        }
        [HttpGet("sachtheoquangcao/{maqc}")]
        public IActionResult getSachtheoqc(string maqc)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Chitietqc> dssach = db.Chitietqcs.Where(t => t.Maqc == maqc).ToList();
                List<CSachHH> ds = new List<CSachHH>();
                foreach(Chitietqc ct in dssach)
                {
                    CSachHH sach = CSachHH.chuyendoi(db.Saches.Find(ct.Masach));
                    if(sach!=null) ds.Add(sach);
                }
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("suatenqc")]
        public IActionResult suatenQC(string maqc, string tenqc)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Quangcao qc = db.Quangcaos.Find(maqc);
                if (qc == null) return NotFound("Không tìm thấy đối tượng!");
                qc.Tenqc = tenqc;
                db.SaveChanges();
                return Ok("Sửa tên thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi sửa, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpPost("chinhhinh")]
        public async Task<IActionResult> suaHinhQC([FromForm] CQuangcaoFile s)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Quangcao qc = db.Quangcaos.Find(s.Maqc);
                if (qc == null) return NotFound("Không tìm thấy đối tượng!");
                string dirfile = "quangcao";
                string filehinh = await CFile.LuuDuongDan(s.Hinhanh, dirfile);
                if (!string.IsNullOrEmpty(filehinh))
                {
                    CFile.XoaFilesach(qc.Hinhanh);
                    qc.Hinhanh = filehinh;
                }
                db.SaveChanges();
                return Ok("Sửa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi sửa, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
    }
}

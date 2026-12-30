using api_qlthuvien.Models;
using api_qlthuvien.MyModels.PhuongThucFile;
using api_qlthuvien.MyModels.SachGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;

namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SachController : ControllerBase
    {
        [HttpGet]
        public IActionResult getDSSach()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CSach> ds = db.Saches.Select(t => CSach.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("{masach}")]
        public IActionResult getSach(string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CSachAll s = CSachAll.chuyendoi(db.Saches.Find(masach));
                return Ok(s);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("chitietxoa/{masach}")]
        public IActionResult getctxSach(string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                CXoaSach s = CXoaSach.chuyendoi(db.Saches.Find(masach));
                if (s == null) return NotFound("Không tìm thấy đối tượng!");
                return Ok(s);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost]
        [Authorize(Roles = "admin")]
        public async Task<IActionResult> themSach([FromForm] CThemSachFile s)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                int count = 1;
                string ma = "s" + count;
                bool flag = false;
                do
                {
                    if (db.Saches.Find(ma) == null)
                    {
                        flag = true;
                    }
                    else
                    {
                        count++;
                        ma = "s" + count;
                    }
                } while (flag == false);
                string dirfile = "sach/" + ma;
                string filesach = await CFile.LuuDuongDan(s.Filesach, dirfile);
                string biatrc = await CFile.LuuDuongDan(s.Biatrc, dirfile);
                string biasau = await CFile.LuuDuongDan(s.Biasau, dirfile);
                CThemSach sachmoi = new CThemSach();
                sachmoi.Masach = ma;
                sachmoi.Tensach = s.Tensach;
                sachmoi.Mota = s.Mota;
                Loaisach ls = db.Loaisaches.Find(s.Maloaisach);
                if(ls.Dangsach == true)
                {
                    sachmoi.Soluong = s.Soluong;
                    sachmoi.Luongton = s.Luongton;
                    sachmoi.Trangthai = s.Trangthai;
                }
                else
                {
                    sachmoi.Soluong = 0;
                    sachmoi.Luongton = 0;
                    sachmoi.Trangthai = true;
                }
                sachmoi.Dongia = s.Dongia;
                sachmoi.Isbn = s.Isbn;
                sachmoi.Ngayph = s.Ngayph;
                sachmoi.Phathanh = s.Phathanh;
                sachmoi.Biatrc = biatrc;
                sachmoi.Biasau = biasau;
                sachmoi.Filesach = filesach;
                sachmoi.Congkhai = s.Congkhai;
                
                sachmoi.Ghichu = s.Ghichu;
                sachmoi.Matg = s.Matg;
                sachmoi.Manxb = s.Manxb;
                sachmoi.Madm = s.Madm;
                sachmoi.Makesach = s.Makesach;
                sachmoi.Maloaisach = s.Maloaisach;
                db.Saches.Add(CThemSach.chuyendoi(sachmoi));
                db.SaveChanges();
                return Ok("Thêm thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi thêm, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpDelete("{masach}")]
        [Authorize(Roles = "admin")]
        public IActionResult xoaSach(string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Sach s = db.Saches.Find(masach);
                if (s == null) return NotFound("Không tìm thấy đối tượng!");
                CFile.XoaThumucsach(s.Filesach);
                db.Saches.Remove(s);
                db.SaveChanges();
                return Ok("Xóa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi xóa, vui lòng kiểm tra dữ liệu hoặc hệ thống!");
            }
        }
        [HttpPut("{masach}")]
        [Authorize(Roles = "admin")]
        public async Task<IActionResult> suaSach([FromForm] CThemSachFile s, string masach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                Sach scu = db.Saches.Find(masach);
                if (scu == null) return NotFound("Không tìm thấy đối tượng!");
                string dirfile = "sach/" + masach;
                string filesach = await CFile.LuuDuongDan(s.Filesach, dirfile);
                if (!string.IsNullOrEmpty(filesach))
                {
                    CFile.XoaFilesach(scu.Filesach);
                    scu.Filesach = filesach;
                }
                    
                string biatrc = await CFile.LuuDuongDan(s.Biatrc, dirfile);
                if (!string.IsNullOrEmpty(biatrc))
                {
                    CFile.XoaFilesach(scu.Biatrc);
                    scu.Biatrc = biatrc;
                }
                    
                string biasau = await CFile.LuuDuongDan(s.Biasau, dirfile);
                if (!string.IsNullOrEmpty(biasau))
                {
                    CFile.XoaFilesach(scu.Biasau);
                    scu.Biasau = biasau;
                }
                    
                scu.Tensach = s.Tensach;
                scu.Mota = s.Mota;
                scu.Luongton = s.Luongton;
                scu.Dongia = s.Dongia;
                scu.Isbn = s.Isbn;
                scu.Ngayph = s.Ngayph;
                scu.Phathanh = s.Phathanh;

                scu.Congkhai = s.Congkhai;
                scu.Trangthai = s.Trangthai;
                scu.Ghichu = s.Ghichu;
                scu.Matg = s.Matg;
                scu.Manxb = s.Manxb;
                scu.Madm = s.Madm;
                scu.Makesach = s.Makesach;
                scu.Maloaisach = s.Maloaisach;
                db.SaveChanges();
                return Ok("Sửa thành công!");
            }
            catch
            {
                return BadRequest("Lỗi khi sửa, vui lòng xem lại dữ liệu hoặc hệ thống!");
            }
        }
        [HttpPost("timkiem")]
        public IActionResult timkiemSach(string tensach)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CSach> ds = db.Saches.Where(t => t.Tensach.Contains(tensach))
                    .Select(t => CSach.chuyendoi(t)).ToList();
                if (ds == null) return NotFound("Không tìm thấy kết quả!");
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("sachhienhanh")]
        public IActionResult getSachhienhanh()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<CSachHH> ds = db.Saches.Where(t => t.Congkhai == true).OrderBy(s => Guid.NewGuid())
                    .Take(8).Select(t => CSachHH.chuyendoi(t)).ToList();
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpGet("sachcuon")]
        public IActionResult getDSSachcuon()
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Loaisach> l = db.Loaisaches.Where(t => t.Dangsach == true).ToList();
                List<CSach> ds = new List<CSach>();
                foreach(Loaisach litem in l)
                {
                    List<Sach> ls = db.Saches.Where(t=>t.Maloaisach == litem.Maloaisach).ToList();
                    if (ls != null)
                    {
                        foreach(Sach s in ls)
                        {
                            ds.Add(CSach.chuyendoi(s));
                        }
                    }
                }
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("locthnhap")]
        [Authorize(Roles = "admin")]
        public IActionResult locThangnhap(int thangnhap)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                List<Nhapsach> dsnhap = db.Nhapsaches.Where(t=>t.Ngaynhap.Month == thangnhap).ToList();
                List<string> dsma = new List<string>();
                if (dsnhap == null) return Ok(new List<CSach>());
                foreach(Nhapsach s in dsnhap)
                {
                    List<Chitietdonnhap> ctnhap = db.Chitietdonnhaps.Where(t => t.Manhap == s.Manhap).ToList();
                    if (ctnhap == null) return Ok(new List<CSach>());
                    foreach(Chitietdonnhap ctn in ctnhap)
                    {
                        bool tontaima = false;
                        foreach(string ma in dsma)
                        {
                            if (ma == ctn.Masach)
                            {
                                tontaima = true;
                                break;
                            }
                        }
                        if(!tontaima) dsma.Add(ctn.Masach);
                    }
                }
                if(dsma.Count == 0) return Ok(new List<CSach>());
                List<CSach> ds = new List<CSach>();
                foreach(string s in dsma)
                {
                    CSach sach = CSach.chuyendoi(db.Saches.Find(s));
                    ds.Add(sach);
                }
                return Ok(ds);
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
        [HttpPost("locnamxb")]
        [Authorize(Roles = "admin")]
        public IActionResult locNamxb(int namxb)
        {
            try
            {
                QLThuvienContext db = new QLThuvienContext();
                if(namxb == 2000)
                {
                    List<CSach> ds = db.Saches.Where(t => t.Ngayph.Value.Year < 2011)
                    .Select(t => CSach.chuyendoi(t)).ToList();
                    return Ok(ds);
                }
                else
                {
                    List<CSach> ds = db.Saches.Where(t => t.Ngayph.Value.Year == namxb)
                    .Select(t => CSach.chuyendoi(t)).ToList();
                    return Ok(ds);
                }
            }
            catch
            {
                return BadRequest("Lỗi hệ thống, vui lòng thử lại sau!");
            }
        }
    }
}

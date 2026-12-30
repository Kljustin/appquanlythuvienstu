using api_qlthuvien.Models;
using BCrypt.Net;

namespace api_qlthuvien.MyModels.NgdungGr
{
    public class CNguoidungDK
    {
        public string Mand { get; set; } = null!;
        public string Tennd { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Matkhau { get; set; } = null!;
        public string Maloai { get; set; } = null!;
        public static Nguoidung chuyendoi(CNguoidungDK nd)
        {
            if (nd == null) return null;
            Nguoidung ngdung = new Nguoidung();
            ngdung.Mand = nd.Mand;
            ngdung.Tennd = nd.Tennd;
            ngdung.Email = nd.Email;
            ngdung.Matkhau = BCrypt.Net.BCrypt.HashPassword(nd.Matkhau);
            ngdung.Maloai = nd.Maloai;
            ngdung.Hoivien = false;
            return ngdung;
        }
    }
}

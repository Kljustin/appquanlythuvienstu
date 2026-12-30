using api_qlthuvien.Models;
using api_qlthuvien.MyModels.EmailGr;
using api_qlthuvien.MyModels.ThanhToanGr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Web;
using VNPAY.NET;
using VNPAY.NET.Enums;
using VNPAY.NET.Models;
using VNPAY.NET.Utilities;


namespace api_qlthuvien.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    
    public class ThanhtoanController : ControllerBase
    {
        private readonly VnpayPayment _payment;

        public ThanhtoanController(VnpayPayment payment)
        {
            _payment = payment;
        }
        [HttpPost("create")]
        [Authorize(Roles = "ngdung")]
        public IActionResult Create(CMuahang c)
        {
            string madon = Guid.NewGuid().ToString("N").Substring(0, 12);
            var ip = HttpContext.Connection.RemoteIpAddress?.ToString() ?? "127.0.0.1";
            var url = _payment.CreatePaymentUrl((double)c.dongia, madon, ip);
            CLuuDB.LuuDonMuaVNPay(madon, c);
            string payurl = url;
            return Ok(new {paymenturl = payurl});
        }

        [HttpGet("callback")]
        public IActionResult Callback()
        {
            var result = _payment.HandleCallback(Request.Query);
            var madon = Request.Query["vnp_OrderInfo"];
            string urltrave = "";
            if (result.IsSuccess)
            {
                urltrave = "http://localhost:3001/thongbaott?dm=1";
                return Redirect(urltrave);
            }
            else
            {
                CLuuDB.XoaDonMuaVNPay(madon);
                urltrave = "http://localhost:3001/thongbaott?dm=0";
                return Redirect(urltrave);
            }
        }

    }
}

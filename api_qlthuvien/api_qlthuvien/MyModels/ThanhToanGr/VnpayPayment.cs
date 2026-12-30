using VNPAY.NET;
using VNPAY.NET.Models;

namespace api_qlthuvien.MyModels.ThanhToanGr
{
    public class VnpayPayment
    {
        private readonly IVnpay _vnpay;

        public VnpayPayment(IConfiguration config)
        {
            var tmnCode = config["Vnpay:TmnCode"];
            var hashSecret = config["Vnpay:HashSecret"];
            var baseUrl = config["Vnpay:BaseUrl"];
            var returnUrl = config["Vnpay:ReturnUrl"];

            _vnpay = new Vnpay();
            _vnpay.Initialize(tmnCode, hashSecret, baseUrl, returnUrl);
        }

        public string CreatePaymentUrl(double amount, string description, string ipAddress)
        {
            var request = new PaymentRequest
            {
                PaymentId = DateTime.Now.Ticks,
                Money = amount,
                Description = description,
                IpAddress = ipAddress
            };

            return _vnpay.GetPaymentUrl(request);
        }

        public PaymentResult HandleCallback(IQueryCollection query)
        {
            return _vnpay.GetPaymentResult(query);
        }

    }
}

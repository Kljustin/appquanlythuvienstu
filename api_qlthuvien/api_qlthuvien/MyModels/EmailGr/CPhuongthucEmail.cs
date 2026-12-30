using MailKit.Security;
using MailKit.Net.Smtp;
using MimeKit;

namespace api_qlthuvien.MyModels.EmailGr
{
    public class CPhuongthucEmail
    {
        public static async Task guiMail(string noinhan, string tieude, string noidung)
        {
            var noigui = "webthu28@gmail.com";
            var displayName = "Thư viện trường STU";
            var password = "wzfncswjjnkeicrk";
            var host = "smtp.gmail.com";
            var port = 587;

            var email = new MimeMessage();
            email.From.Add(new MailboxAddress(displayName, noigui));
            email.To.Add(MailboxAddress.Parse(noinhan));
            email.Subject = tieude;

            var builder = new BodyBuilder
            {
                HtmlBody = noidung
            };

            email.Body = builder.ToMessageBody();

            using var smtp = new SmtpClient();
            await smtp.ConnectAsync(host, port, SecureSocketOptions.StartTls);
            await smtp.AuthenticateAsync(noigui, password);
            await smtp.SendAsync(email);
            await smtp.DisconnectAsync(true);
        }
    }
}

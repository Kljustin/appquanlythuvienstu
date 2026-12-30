using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace api_qlthuvien.MyModels.TokenGr
{
    public class CToken
    {
        public static string TaoToken(string tenngdung, string quyen)
        {
            var claims = new[]
            {
            new Claim(ClaimTypes.Name, tenngdung),
            new Claim(ClaimTypes.Role, quyen)
        };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("12a56c34bhashefg12a56c14bkrshefh"));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: "nguoi-dung",
                audience: "nguoi-dung",
                claims: claims,
                expires: DateTime.Now.AddHours(24),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}

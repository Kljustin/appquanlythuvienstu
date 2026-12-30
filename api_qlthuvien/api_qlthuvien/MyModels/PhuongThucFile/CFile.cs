namespace api_qlthuvien.MyModels.PhuongThucFile
{
    public class CFile
    {
        public static async Task<string> LuuDuongDan(IFormFile filerec, string tmucfile)
        {
            string ddan = "/uploads/" + tmucfile;
            string tte = "uploads/" + tmucfile;
            var file = filerec;

            if (file != null && file.Length > 0)
            {
                // Tạo đường dẫn thư mục
                var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", tte);
                if (!Directory.Exists(folderPath))
                    Directory.CreateDirectory(folderPath); // Tạo nếu chưa có

                // Tạo tên file ngẫu nhiên, giữ nguyên phần mở rộng
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
                var fullPath = Path.Combine(folderPath, fileName);

                // Ghi file vào ổ đĩa
                using (var stream = new FileStream(fullPath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                // Đường dẫn lưu trong database (tính từ wwwroot)
                var filePathForDb = Path.Combine(ddan, fileName).Replace("\\", "/");
                return filePathForDb;
            }
            else
            {
                return "";
            }
        }
        public static void XoaFilesach(string dbPath)
        {
            if (string.IsNullOrEmpty(dbPath))
                return;
            var relativePath = dbPath.TrimStart('/');
            var physicalPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", relativePath);

            if (File.Exists(physicalPath))
            {
                File.Delete(physicalPath);
                return;
            }

            return;
        }
        public static void XoaThumucsach(string dbPath)
        {
            if (string.IsNullOrEmpty(dbPath))
                return;
            var relativePath = dbPath.Substring("/uploads/sach/".Length);
            var folderName = relativePath.Split('/')[0];
            var fullFolderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads/sach", folderName);

            if (Directory.Exists(fullFolderPath))
            {
                Directory.Delete(fullFolderPath, true);
                return;
            }

            return;
        }
    }
}

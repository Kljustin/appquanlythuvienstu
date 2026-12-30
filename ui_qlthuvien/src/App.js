import './App.css';
import LayoutNgdung from './components/Layout/LayoutNgDung';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import TrangChu from './components/TrangChu/TrangChu';
import ChiTietSach from './components/ChiTietSach/ChiTietSach';
import DangNhap from './components/DangNhap/DangNhap';
import DangKy from './components/DangNhap/DangKy';
import TimKiem from './components/TimKiem/TimKiem';
import DanhMuc from './components/DanhMuc/DanhMuc';
import TacGia from './components/TacGia/TacGia';
import NhaXuatBan from './components/Nhaxuatban/NhaXuatBan';
import KeSach from './components/KeSach/KeSach';
import ThongTinTaiKhoan from './components/ThongTinTaiKhoan/ThongTinTaiKhoan';
import ThongBaoTT from './components/ChiTietSach/ThongBaoTT';
import LichSu from './components/LichSu/LichSu';
import HoTro from './components/HoTro/HoTro';
import ChiTietQC from './components/ChiTietQC/ChiTietQC';
import GioiThieu from './components/GioiThieu/GioiThieu';
import HuongDan from './components/HuongDan/HuongDan';
import LichSuMuon from './components/LichSu/LichSuMuon';
import DangNhapQR from './components/DangNhap/DangNhapQR';
import { ToastContainer } from 'react-toastify';
import ChiTietHoTro from './components/HoTro/ChiTietHoTro';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Layout bao quanh các route con */}
          <Route path="/" element={<LayoutNgdung />}>
            <Route index element={<Navigate to="/trangchu" replace />} />

            <Route path="trangchu" element={<TrangChu />} />
            <Route path="trangchu/chitietsach" element={<ChiTietSach />} />
            <Route path="trangchu/chitietqc" element={<ChiTietQC />} />

            <Route path="dangnhap" element={<DangNhap />} />
            <Route path="dangnhap/dangnhapqr" element={<DangNhapQR />} />
            <Route path="dangnhap/dangky" element={<DangKy />} />

            <Route path="thongtintaikhoan" element={<ThongTinTaiKhoan />} />

            <Route path="timkiem" element={<TimKiem />} />

            <Route path="danhmuc" element={<DanhMuc />} />

            <Route path="tacgia" element={<TacGia />} />

            <Route path="nhaxuatban" element={<NhaXuatBan />} />

            <Route path="kesach" element={<KeSach />} />

            <Route path="thongbaott" element={<ThongBaoTT />} />

            <Route path="lichsu" element={<LichSu />} />
            <Route path="lsmuon" element={<LichSuMuon />} />

            <Route path="hotro" element={<HoTro />} />
            <Route path="hotro/chitiethotro" element={<ChiTietHoTro />} />

            <Route path="gioithieu" element={<GioiThieu />} />

            <Route path="huongdan" element={<HuongDan />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </div>
  );
}

export default App;

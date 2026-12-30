import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import LayoutAdmin from './components/Layout/LayoutAdmin';
import QuanLySach from './components/QuanLySach/QuanLySach';
import ThemSach from './components/QuanLySach/ThemSach';
import QuanLyKeSach from './components/QuanLyKeSach/QuanLyKeSach';
import QuanLyTacGia from './components/QuanLyTacGia/QuanLyTacGia';
import ThemTacGia from './components/QuanLyTacGia/ThemTacGia';
import XoaTacGia from './components/QuanLyTacGia/XoaTacGia';
import SuaTacGia from './components/QuanLyTacGia/SuaTacGia';
import QuanLyNhaCungCap from './components/QuanLyNhaCungCap/QuanLyNhaCungCap';
import ThemNhaCungCap from './components/QuanLyNhaCungCap/ThemNhaCungCap';
import XoaNhaCungCap from './components/QuanLyNhaCungCap/XoaNhaCungCap';
import SuaNhaCungCap from './components/QuanLyNhaCungCap/SuaNhaCungCap';
import QuanLyLoaiSach from './components/QuanLyLoaiSach/QuanLyLoaiSach';
import ThemLoaiSach from './components/QuanLyLoaiSach/ThemLoaiSach';
import XoaLoaiSach from './components/QuanLyLoaiSach/XoaLoaiSach';
import ThemKeSach from './components/QuanLyKeSach/ThemKeSach';
import XoaKeSach from './components/QuanLyKeSach/XoaKeSach';
import QuanLyDanhMuc from './components/QuanLyDanhMuc/QuanLyDanhMuc';
import ThemDanhMuc from './components/QuanLyDanhMuc/ThemDanhMuc';
import XoaDanhMuc from './components/QuanLyDanhMuc/XoaDanhMuc';
import QuanLyNhaXuatBan from './components/QuanLyNhaXuatBan/QuanLyNhaXuatBan';
import ThemNhaXuatBan from './components/QuanLyNhaXuatBan/ThemNhaXuatBan';
import XoaNhaXuatBan from './components/QuanLyNhaXuatBan/XoaNhaXuatBan';
import QuanLyHoaDonNhapSach from './components/QuanLyHoaDonNhapSach/QuanLyHoaDonNhapSach';
import SuaHoaDonNhapSach from './components/QuanLyHoaDonNhapSach/SuaHoaDonNhapSach';
import XoaHoaDonNhapSach from './components/QuanLyHoaDonNhapSach/XoaHoaDonNhapSach';
import ThemHoaDonNhapSach from './components/QuanLyHoaDonNhapSach/ThemHoaDonNhapSach';
import QuanLyHoaDonBanSach from './components/QuanLyHoaDonBanSach/QuanLyHoaDonBanSach';
import ThemHoaDonBanSach from './components/QuanLyHoaDonBanSach/ThemHoaDonBanSach';
import SuaHoaDonBanSach from './components/QuanLyHoaDonBanSach/SuaHoaDonBanSach';
import XoaHoaDonBanSach from './components/QuanLyHoaDonBanSach/XoaHoaDonBanSach';
import QuanLyMuon from './components/QuanLyMuon/QuanLyMuon';
import QuanLyTra from './components/QuanLyTra/QuanLyTra';
import ThemDonMuon from './components/QuanLyMuon/ThemDonMuon';
import SuaDonMuon from './components/QuanLyMuon/SuaDonMuon';
import XoaDonMuon from './components/QuanLyMuon/XoaDonMuon';
import ChiTietDonTra from './components/QuanLyTra/ChiTietDonTra';
import ChiTietSach from './components/QuanLySach/ChiTietSach';
import XoaSach from './components/QuanLySach/XoaSach';
import SuaSach from './components/QuanLySach/SuaSach';
import QuanLyQuangCao from './components/QuanLyQuangCao/QuanLyQuangCao';
import TaiKhoanNguoiDung from './components/TaiKhoanNguoiDung/TaiKhoanNguoiDung';
import SuaChiTietDonTra from './components/QuanLyTra/SuaChiTietDonTra';
import HoTroNguoiDung from './components/HoTroNguoiDung/HoTroNguoiDung';
import TraLoiCauHoi from './components/HoTroNguoiDung/TraLoiCauHoi';
import SuaDanhMuc from './components/QuanLyDanhMuc/SuaDanhMuc';
import SuaNhaXuatBan from './components/QuanLyNhaXuatBan/SuaNhaXuatBan';
import ChiTietQuangCao from './components/QuanLyQuangCao/ChiTietQuangCao';
import SuaTenQC from './components/QuanLyQuangCao/SuaTenQC';
import SuaHinhQC from './components/QuanLyQuangCao/SuaHinhQC';
import LayoutThongKe from './components/Layout/LayoutThongKe';
import ThongKeQuaHan from './components/ThongKe/ThongKeQuaHan';
import ThongKeMuon from './components/ThongKe/ThongKeMuon';
import ThongKeNhap from './components/ThongKe/ThongKeNhap';
import ThongKeTra from './components/ThongKe/ThongKeTra';
import DangNhapAdmin from './components/DangNhapAdmin/DangNhapAdmin';
import DangKyQR from './components/TaiKhoanNguoiDung/DangKyQR';
import FormDKQR from './components/TaiKhoanNguoiDung/FormDKQR';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import DoanhThu from './components/DoanhThu/DoanhThu';
import { useEffect, useState } from 'react';
import TrangDangXuat from './components/DangNhapAdmin/TrangDangXuat';
import TraCuuSinhVien from './components/TraCuuSinhVIen/TraCuuSinhVien';
import KetQuaTraCuu from './components/TraCuuSinhVIen/KetQuaTraCuu';

function App() {
  const [trthaidn, setTrthaidn] = useState(!!sessionStorage.getItem('tokendn'));
  useEffect (()=>{
    const handleChangeStore = () => {
      setTrthaidn(!!sessionStorage.getItem('tokendn'));
    }
    window.addEventListener('storage', handleChangeStore);
    return () => window.removeEventListener('storage', handleChangeStore);
  }, []);
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {
            !trthaidn ?
              <Route path='/'>
                <Route index element={<Navigate to="/dangnhapadmin" replace />} />
                <Route path="dangnhapadmin" element={<DangNhapAdmin onLogin={() => setTrthaidn(true)}/>} />
              </Route>

              :

              <Route path="/" element={<LayoutAdmin />}>
                <Route index element={<Navigate to="/quanlysach" replace />} />
                <Route path="quanlysach" element={<QuanLySach />} />
                <Route path="quanlysach/themsach" element={<ThemSach />} />
                <Route path="quanlysach/chitietsach" element={<ChiTietSach />} />
                <Route path="quanlysach/xoasach" element={<XoaSach />} />
                <Route path="quanlysach/suasach" element={<SuaSach />} />

                <Route path="quanlykesach" element={<QuanLyKeSach />} />
                <Route path="quanlykesach/themkesach" element={<ThemKeSach />} />
                <Route path="quanlykesach/xoakesach" element={<XoaKeSach />} />

                <Route path="quanlytacgia" element={<QuanLyTacGia />} />
                <Route path="quanlytacgia/themtacgia" element={<ThemTacGia />} />
                <Route path="quanlytacgia/xoatacgia" element={<XoaTacGia />} />
                <Route path="quanlytacgia/suatacgia" element={<SuaTacGia />} />

                <Route path="quanlynhacungcap" element={<QuanLyNhaCungCap />} />
                <Route path="quanlynhacungcap/themnhacungcap" element={<ThemNhaCungCap />} />
                <Route path="quanlynhacungcap/xoanhacungcap" element={<XoaNhaCungCap />} />
                <Route path="quanlynhacungcap/suanhacungcap" element={<SuaNhaCungCap />} />

                <Route path="quanlyloaisach" element={<QuanLyLoaiSach />} />
                <Route path="quanlyloaisach/themloaisach" element={<ThemLoaiSach />} />
                <Route path="quanlyloaisach/xoaloaisach" element={<XoaLoaiSach />} />

                <Route path="quanlydanhmuc" element={<QuanLyDanhMuc />} />
                <Route path="quanlydanhmuc/themdanhmuc" element={<ThemDanhMuc />} />
                <Route path="quanlydanhmuc/xoadanhmuc" element={<XoaDanhMuc />} />
                <Route path="quanlydanhmuc/suadanhmuc" element={<SuaDanhMuc />} />

                <Route path="quanlynhaxuatban" element={<QuanLyNhaXuatBan />} />
                <Route path="quanlynhaxuatban/themnhaxuatban" element={<ThemNhaXuatBan />} />
                <Route path="quanlynhaxuatban/xoanhaxuatban" element={<XoaNhaXuatBan />} />
                <Route path="quanlynhaxuatban/suanhaxuatban" element={<SuaNhaXuatBan />} />

                <Route path="quanlyhoadonnhapsach" element={<QuanLyHoaDonNhapSach />} />
                <Route path="quanlyhoadonnhapsach/suahoadonnhapsach" element={<SuaHoaDonNhapSach />} />
                <Route path="quanlyhoadonnhapsach/xoahoadonnhapsach" element={<XoaHoaDonNhapSach />} />
                <Route path="quanlyhoadonnhapsach/themhoadonnhapsach" element={<ThemHoaDonNhapSach />} />

                <Route path="quanlyhoadonbansach" element={<QuanLyHoaDonBanSach />} />
                <Route path="quanlyhoadonbansach/themhoadonbansach" element={<ThemHoaDonBanSach />} />
                <Route path="quanlyhoadonbansach/suahoadonbansach" element={<SuaHoaDonBanSach />} />
                <Route path="quanlyhoadonbansach/xoahoadonbansach" element={<XoaHoaDonBanSach />} />

                <Route path="quanlymuon" element={<QuanLyMuon />} />
                <Route path="quanlymuon/themdonmuon" element={<ThemDonMuon />} />
                <Route path="quanlymuon/suadonmuon" element={<SuaDonMuon />} />
                <Route path="quanlymuon/xoadonmuon" element={<XoaDonMuon />} />

                <Route path="quanlytra" element={<QuanLyTra />} />
                <Route path="quanlytra/chitietdontra" element={<ChiTietDonTra />} />
                <Route path="quanlytra/chitietdontra/suachitietdontra" element={<SuaChiTietDonTra />} />

                <Route path="quanlyquangcao" element={<QuanLyQuangCao />} />
                <Route path="quanlyquangcao/chitietquangcao" element={<ChiTietQuangCao />} />
                <Route path="quanlyquangcao/chitietquangcao/suatenqc" element={<SuaTenQC />} />
                <Route path="quanlyquangcao/chitietquangcao/suahinhqc" element={<SuaHinhQC />} />

                <Route path="taikhoannguoidung" element={<TaiKhoanNguoiDung />} />
                <Route path="taikhoannguoidung/dangkyqr" element={<DangKyQR />} />
                <Route path="taikhoannguoidung/dangkyqr/formdkqr" element={<FormDKQR />} />

                <Route path="hotronguoidung" element={<HoTroNguoiDung />} />
                <Route path="hotronguoidung/traloicauhoi" element={<TraLoiCauHoi />} />

                <Route path='thongke' element={<LayoutThongKe />}>
                  <Route index element={<Navigate to="thongkemuon" replace />} />
                  <Route path="thongkemuon" element={<ThongKeMuon />} />
                  <Route path="thongkequahan" element={<ThongKeQuaHan />} />
                  <Route path="thongkecannhap" element={<ThongKeNhap />} />
                  <Route path="thongketra" element={<ThongKeTra />} />
                </Route>

                <Route path="doanhthu" element={<DoanhThu />} />

                <Route path="dangxuat" element={<TrangDangXuat />} />

                <Route path="tracuusinhvien" element={<TraCuuSinhVien />} />
                <Route path="tracuusinhvien/ketquatracuu" element={<KetQuaTraCuu />} />
              </Route>
          }

        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </div>
  );
}

export default App;

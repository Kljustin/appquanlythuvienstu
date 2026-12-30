import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import logo from '../asset/logo.jpg';
import './css/LayoutAdmin.css';

function LayoutAdmin() {
    const navigate = useNavigate();
    const location = useLocation();
    
    return (
        <div style={{ textAlign: 'justify', padding: '0', margin: '0' }}>
            <div className="header_trang">
                <table style={{width:'100%'}}>
                    <tbody>
                        <tr>
                            <td>GIAO DIỆN QUẢN LÝ</td>
                            <td style={{textAlign:'right'}}>
                                <img src={logo} alt='logo' style={{width:'55px', padding:'0', margin:'0'}}/>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div>
                <table className='chnang' cellSpacing='0' cellPadding='0' style={{ width: '100%' }}>
                    <tbody>
                        <tr>
                            <td className='menu'>
                                <div className='menu_trang'>
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlysach') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlysach')}}>QUẢN LÝ SÁCH</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlykesach') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlykesach')}}>QUẢN LÝ KỆ SÁCH</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlydanhmuc') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlydanhmuc')}}>QUẢN LÝ DANH MỤC</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlytacgia') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlytacgia')}}>QUẢN LÝ TÁC GIẢ</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlynhacungcap') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlynhacungcap')}}>QUẢN LÝ NHÀ CUNG CẤP</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlynhaxuatban') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlynhaxuatban')}}>QUẢN LÝ NHÀ XUẤT BẢN</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlyloaisach') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlyloaisach')}}>QUẢN LÝ LOẠI SÁCH</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlymuon') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlymuon')}}>QUẢN LÝ MƯỢN</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlytra') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlytra')}}>QUẢN LÝ TRẢ</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlyhoadonnhapsach') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlyhoadonnhapsach')}}>QUẢN LÝ HÓA ĐƠN NHẬP SÁCH</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlyhoadonbansach') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlyhoadonbansach')}}>QUẢN LÝ HÓA ĐƠN BÁN SÁCH</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/quanlyquangcao') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/quanlyquangcao')}}>QUẢN LÝ QUẢNG CÁO</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/hotronguoidung') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/hotronguoidung')}}>HỖ TRỢ NGƯỜI DÙNG</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/taikhoannguoidung') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/taikhoannguoidung')}}>TÀI KHOẢN NGƯỜI DÙNG</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/thongke') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/thongke')}}>THỐNG KÊ</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/doanhthu') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/doanhthu')}}>DOANH THU</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/tracuusinhvien') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/tracuusinhvien')}}>TRA CỨU SINH VIÊN</button><br />
                                    <button style={{
                                        backgroundColor: location.pathname.startsWith('/dangxuat') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/dangxuat')}}>ĐĂNG XUẤT</button><br />
                                </div>
                            </td>
                            <td>
                                <div className='content_trang'>
                                    <div style={{fontSize:'large'}}>
                                        <Outlet />
                                    </div>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className='footer_trang'></div>
        </div>
    )
}
export default LayoutAdmin;
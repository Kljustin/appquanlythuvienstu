import { useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';
import './css/LayoutNgDung.css';
import logo from '../asset/logo.jpg';
function LayoutNgdung() {
    const navRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();
    const [ten, setTen] = useState('');
    function myFunction() {
        if (navRef.current) {
            if (navRef.current.className === "topnav") {
                navRef.current.className += " responsive";
            } else {
                navRef.current.className = "topnav";
            }
        }
    }
    const handleTentim = (e) => {
        e.preventDefault();
        setTen(e.target.value);
    }
    const handleTim = () => {
        navigate('Timkiem', { state: { ten } })
    }
    return (
        <div>
            <div className="topnav" ref={navRef} id="myTopnav">
                <Link to="/trangchu" style={{
                    backgroundColor: location.pathname.startsWith('/trangchu') ? "#ed504e" : ""
                }}>TRANG CHỦ</Link>
                <Link to="/gioithieu" style={{
                    backgroundColor: location.pathname.startsWith('/gioithieu') ? "#ed504e" : ""
                }}>GIỚI THIỆU</Link>
                <Link to="/lichsu" style={{
                    backgroundColor: location.pathname.startsWith('/lichsu') ? "#ed504e" : ""
                }}>LỊCH SỬ MUA</Link>
                <Link to="/lsmuon" style={{
                    backgroundColor: location.pathname.startsWith('/lsmuon') ? "#ed504e" : ""
                }}>LỊCH SỬ MƯỢN</Link>
                {
                    sessionStorage.getItem('ma') ?
                        <Link to="/thongtintaikhoan" style={{
                            backgroundColor: location.pathname.startsWith('/thongtintaikhoan') ? "#ed504e" : ""
                        }}><div style={{ textTransform: 'uppercase' }}>{sessionStorage.getItem('ten')}</div></Link>
                        :
                        <Link to="/dangnhap" style={{
                            backgroundColor: location.pathname.startsWith('/dangnhap') ? "#ed504e" : ""
                        }}>ĐĂNG NHẬP</Link>
                }

                <a href="#icon" className="icon" onClick={myFunction}>
                    <i className='bxr bx-menu' style={{ 'color': '#ffffff' }}></i>
                </a>
                <img src={logo} alt="logo" style={{ width: '100px', float: 'right', padding: '18px' }} />
            </div>
            <div className="page_con clearfix" style={{ marginBottom: '20px' }}>
                <div className="sidebar_top">
                    <ul className="noidung_sbtop" style={{ 'listStyleType': 'none' }}>
                        <li><button style={{
                            backgroundColor: location.pathname.startsWith('/danhmuc') ? "#ed504e" : ""
                        }}
                            onClick={() => { navigate('/danhmuc') }}>DANH MỤC</button></li>
                        <li><button style={{
                            backgroundColor: location.pathname.startsWith('/tacgia') ? "#ed504e" : ""
                        }}
                            onClick={() => { navigate('/tacgia') }}>TÁC GIẢ</button></li>
                        <li><button style={{
                            backgroundColor: location.pathname.startsWith('/nhaxuatban') ? "#ed504e" : ""
                        }}
                            onClick={() => { navigate('/nhaxuatban') }}>NHÀ XUẤT BẢN</button></li>
                        <li><button style={{
                            backgroundColor: location.pathname.startsWith('/kesach') ? "#ed504e" : ""
                        }}
                            onClick={() => { navigate('/kesach') }}>KỆ SÁCH</button></li>
                    </ul>
                    <div className="tenCNP">
                        <i>CHỨC NĂNG PHỤ</i>
                    </div>
                    <ul className="noidung_sbbot" style={{ 'listStyleType': 'none' }}>
                        <li><button style={{
                            backgroundColor: location.pathname.startsWith('/hotro') ? "#ed504e" : ""
                        }}
                            onClick={() => { navigate('/hotro') }}>HỖ TRỢ</button></li>
                        <li><button style={{
                            backgroundColor: location.pathname.startsWith('/huongdan') ? "#ed504e" : ""
                        }}
                            onClick={() => { navigate('/huongdan') }}>HƯỚNG DẪN</button></li>
                        <li><button>NGHIỆP VỤ</button></li>
                        <li><button>QUYẾT ĐỊNH</button></li>
                    </ul>
                </div>
                <div className="content_area" style={{ textAlign: 'justify', fontSize: 'large' }}>
                    <table className="table table-borderless">
                        <tbody>
                            <tr>
                                <td style={{ width: '80%' }}>
                                    <input type="text" className="form-control"
                                        style={{ border: '1px solid black', height: '45px' }}
                                        value={ten}
                                        onChange={handleTentim} />
                                </td>
                                <td>
                                    <button className="btn btn-danger form-control" onClick={handleTim}>
                                        <div className="btn_tim">Tìm kiếm</div>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <Outlet />
                </div>
            </div>
            <footer style={{ background: '#0948b2', padding: '10px', textAlign: 'center', position: 'static' }}>
                <div className="container" style={{
                    paddingTop: '20px', paddingBottom: '20px', textAlign: 'justify',
                    color: 'white'
                }}>
                    <div className="row">
                        <div className="col-lg-6 col-md-6 col-sm-12">
                            <img src={logo} alt="logo" style={{ width: '100px' }} />
                            <h5 style={{ fontWeight: 'bold', padding: '20px 0px' }}>TRƯỜNG ĐẠI HỌC CÔNG NGHỆ SÀI GÒN</h5>
                            <div>Địa chỉ: 180 Cao Lỗ, Phường 4, Quận 8, Hồ Chí Minh</div>
                            <div>Số điện thoại: 028 3850 5520</div>
                            <div>Email: contact@stu.edu.vn</div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12">
                            {
                                sessionStorage.getItem('ma') ? null :
                                    <div>
                                        <h5 style={{ fontWeight: 'bold', paddingTop: '20px' }}>Bạn muốn sử dụng thư viện? Hãy đăng nhập và trải nghiệm</h5>
                                        <button className="btn form-control" onClick={() => {
                                            navigate('/dangnhap');
                                        }}
                                            style={{ backgroundColor: '#ed504e', color: 'white' }}>Đăng nhập</button>
                                    </div>

                            }
                            <h5 style={{ fontWeight: 'bold', paddingTop: '20px' }}>Bạn muốn đóng góp ý kiến?</h5>
                            <button className="btn btn-danger form-control"
                                style={{ backgroundColor: '#ed504e', color: 'white' }}
                                onClick={() => {
                                    navigate('/hotro');
                                }}>Liên hệ</button>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
export default LayoutNgdung;
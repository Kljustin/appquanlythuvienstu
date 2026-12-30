import { useState } from "react";
import Swal from "sweetalert2";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import logo from '../asset/logo.jpg';

function DangNhapAdmin({ onLogin }) {
    const [tendn, setTendn] = useState('');
    const [matkhau, setMatkhau] = useState('');
    const [load, setLoad] = useState(false);
    const navigate = useNavigate();
    const handleTendn = (e) => {
        setTendn(e.target.value);
    }
    const handleMatkhau = (e) => {
        setMatkhau(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoad(true);
        const result = await Swal.fire({
            title: 'Đăng nhập admin',
            text: 'Bạn có đồng ý đăng nhập vào hệ thống?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Đăng nhập',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                const response = await Api.post('Nguoidung/dangnhapadmin', {
                    tendn: tendn,
                    matkhau: matkhau
                });
                sessionStorage.setItem('tokendn', response.data);
                onLogin();
                navigate('/');
                setLoad(false);
                toast.success("Đăng nhập quản trị viên thành công!", {
                    autoClose: 5000
                });
            }
            catch (err) {
                if (err.response && err.response.data) {
                    toast.error(err.response.data, {
                        autoClose: 5000
                    });
                } else {
                    toast.error('Có lỗi xảy ra khi kết nối server!', {
                        autoClose: 5000
                    });
                }
                setLoad(false);
            }
        }
        else {
            toast.info("Bạn đã hủy xác nhận!", {
                autoClose: 5000
            });
        }
    }
    return (
        <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            position: 'fixed',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#0948b2'
        }}>
            <div style={{
                height: '50%',
                width: '50%',
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '20px',
                boxShadow: '0 0 20px black'
            }}>
                <h1 style={{ fontWeight: 'bold' }}>ĐĂNG NHẬP ADMIN</h1>
                <form style={{ textAlign: 'justify', fontSize: 'large' }} onSubmit={handleSubmit}>
                    <label><strong>Tên đăng nhập</strong></label>
                    <input type="text" className="form-control" value={tendn} onChange={handleTendn} style={{
                        border: '1px solid black',
                        borderRadius: '20px'
                    }} 
                    placeholder="Nhập tên đăng nhập"/><br />
                    <label><strong>Mật khẩu</strong></label>
                    <input type="password" className="form-control" value={matkhau} onChange={handleMatkhau} style={{
                        border: '1px solid black',
                        borderRadius: '20px'
                    }} 
                    placeholder="Nhập mật khẩu"/><br />
                    <button className="btn btn-success form-control" style={{
                        margin: '20px 0px', borderRadius: '20px'
                    }} disabled={load}>
                        {load ?
                        <div className="spinner-border text-light"></div>
                        :
                        'Đăng nhập'}</button>
                </form>
                <div>
                    <img src={logo} alt='logo' style={{ width: '120px', padding: '0', margin: '10px' }} />
                </div>
            </div>
        </div>
    )
}
export default DangNhapAdmin;
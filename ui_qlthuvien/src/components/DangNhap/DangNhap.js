import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import { toast } from "react-toastify";

function DangNhap() {
    const navigate = useNavigate();
    const [mand, setMand] = useState('');
    const [mk, setMk] = useState('');
    const handleMa = (e) => {
        setMand(e.target.value);
    }
    const handleMK = (e) => {
        setMk(e.target.value);
    }
    const handleDK = () => {
        navigate('/dangnhap/dangky');
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await Api.post('Nguoidung/dangnhap', {
                mand: mand,
                matkhau: mk
            });
            sessionStorage.setItem("ma", response.data.mand);
            sessionStorage.setItem("ten", response.data.tennd);
            sessionStorage.setItem("tokendn", response.data.tokendn);
            navigate('/trangchu');
            toast.success("Đăng nhập thành công!", {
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
        }
    }
    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ fontWeight: 'bold' }}>ĐĂNG NHẬP TÀI KHOẢN</h1><br />
            <form onSubmit={handleSubmit}>
                <label>Mã số</label>
                <input type="text" className="form-control"
                    placeholder="Nhập mã số người dùng (mã số sinh viên)"
                    style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Mã số không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    onChange={handleMa} /><br />
                <label>Mật khẩu</label>
                <input type="password" className="form-control"
                    placeholder="Nhập mật khẩu"
                    style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Mật khẩu không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    onChange={handleMK} /><br />
                <button className="btn btn-success form-control">Đăng nhập</button>
            </form>
            <div style={{ width: '100%', textAlign: 'center', margin: '10px' }}>Hoặc đăng nhập bằng mã QR</div>
            <button className="btn btn-secondary form-control" onClick={() => navigate('/dangnhap/dangnhapqr')}>Đăng nhập bằng mã QR</button>
            <br />
            <br />
            <div style={{ width: '100%', textAlign: 'center' }}>Chưa có tài khoản?</div>
            <br />
            <button className="btn btn-primary form-control" onClick={handleDK}>Đăng ký</button>
        </div>
    )
}
export default DangNhap;
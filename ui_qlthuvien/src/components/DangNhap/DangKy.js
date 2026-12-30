import { useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";

function DangKy() {
    const [mand, setMand] = useState('');
    const [tennd, setTennd] = useState('');
    const [email, setEmail] = useState('');
    const [mk, setMk] = useState('');
    const [nlmk, setNlmk] = useState('');
    const [maloai, setMaloai] = useState('lnd1');
    const [em, setEm] = useState(null);
    const navigate = useNavigate();
    const handleND = (e) => {
        setMand(e.target.value);
    }
    const handleTND = (e) => {
        setTennd(e.target.value);
    }
    const handleEml = (e) => {
        setEmail(e.target.value);
    }
    const handleMK = (e) => {
        setMk(e.target.value);
    }
    const handleNLMK = (e) => {
        setNlmk(e.target.value);
    }
    const handleMaloai = (e) => {
        setMaloai(e.target.value);
    }
    const validateEmail = (email) => {
        const re = /^DH\d{8}@student\.stu\.edu\.vn$/;
        const re2 = /^[a-zA-Z]+\.[a-zA-Z]+@stu\.edu\.vn$/;
        if (maloai === 'lnd1')
            return re.test(email);
        else
            return re2.test(email);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateEmail(email)) {
            setEm('Email không hợp lệ, vui lòng nhập email hợp lệ!');
            return;
        }
        if (mk !== nlmk) {
            setEm('Mật khẩu không trùng khớp!');
            return;
        }
        try {
            await Api.post('Nguoidung/dangky', {
                mand: mand,
                tennd: tennd,
                email: email,
                matkhau: mk,
                maloai: maloai
            });
            alert('Đăng ký thành công!');
            navigate('/dangnhap');
        }
        catch (err) {
            if (err.response && err.response.data) {
                setEm(err.response.data);
            } else {
                setEm('Có lỗi xảy ra khi kết nối server!');
            }
        }
    }
    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ fontWeight: 'bold' }}>ĐĂNG KÝ TÀI KHOẢN</h1><br />
            {em && <div style={{ color: 'red' }}>Lỗi: {em}<br /><br /></div>}
            <form onSubmit={handleSubmit}>
                <label>Mã số</label>
                <input type="text" className="form-control"
                    placeholder="Nhập mã số người dùng (mã số)"
                    style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Mã số không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    onChange={handleND} /><br />
                <label>Tên người dùng</label>
                <input type="text" className="form-control"
                    placeholder="Nhập tên người dùng"
                    style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Tên người dùng không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    onChange={handleTND} /><br />
                <label>Email trường (được cung cấp cho mỗi người)</label>
                <input type="text" className="form-control"
                    placeholder="Nhập email"
                    style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Email không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    onChange={handleEml} /><br />
                <label>Mật khẩu</label>
                <input
                    type="password"
                    className="form-control"
                    style={{ border: '1px solid black' }}
                    required
                    minLength={8}
                    maxLength={20}
                    placeholder="Nhập mật khẩu"
                    onInvalid={(e) => {
                        const value = e.target.value;
                        if (e.target.validity.valueMissing) {
                            e.target.setCustomValidity("Mật khẩu không được để trống");
                        } else if (/\s/.test(value)) {
                            e.target.setCustomValidity("Mật khẩu không được chứa khoảng trắng");
                        } else if (e.target.validity.tooShort || e.target.validity.tooLong) {
                            e.target.setCustomValidity("Mật khẩu phải từ 8 đến 20 ký tự");
                        } else {
                            e.target.setCustomValidity("");
                        }
                    }}
                    onInput={e => e.target.setCustomValidity('')}
                    onChange={handleMK}
                /><br />
                <label>Nhập lại mật khẩu</label>
                <input type="password" className="form-control"
                    placeholder="Nhập lại mật khẩu"
                    style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Nhập lại mật khẩu không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    onChange={handleNLMK} /><br />
                <label>Loại người dùng</label>
                <select className="form-control" style={{ border: '1px solid black' }} onChange={handleMaloai}>
                    <option value="lnd1">Sinh viên</option>
                    <option value="lnd2">Giáo viên</option>
                </select><br />
                <button className="btn btn-success form-control">Đăng ký</button>
            </form><br />
        </div>
    )
}
export default DangKy;
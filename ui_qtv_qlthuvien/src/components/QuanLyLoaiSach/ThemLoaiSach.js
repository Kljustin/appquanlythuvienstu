import { useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function ThemLoaiSach() {
    const [tenloaisach, setTenloaisach] = useState('');
    const [dangsach, setDangsach] = useState(true);
    const navigate = useNavigate();
    const handleTen = (e) => {
        e.preventDefault();
        setTenloaisach(e.target.value);
    }
    const handleDang = (e) => {
        e.preventDefault();
        setDangsach(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn thêm loại sách này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thêm',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post('Loaisach', {
                    tenloaisach: tenloaisach,
                    dangsach: dangsach,
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlyloaisach');
                toast.success("Thêm loại sách thành công!", {
                    autoClose: 5000
                });
            }
            catch (err) {
                if (err.response && err.response.status === 401) {
                    const resultDN = await Swal.fire({
                        title: 'Thông báo',
                        text: "Bạn cần đăng nhập lại để thực hiện thao tác!",
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: 'blue',
                        cancelButtonColor: 'grey',
                        confirmButtonText: 'Đăng nhập',
                        cancelButtonText: 'Đăng xuất'
                    })
                    if (resultDN.isConfirmed) {
                        dangxuat();
                    }
                    else {
                        dangxuat();
                    }
                }
                else if (err.response && err.response.data) {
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
        else {
            toast.info('Bạn đã hủy xác nhận!', {
                autoClose: 5000
            });
        }
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>THÊM LOẠI SÁCH</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Tên loại sách</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập tên loại sách"
                    required
                    onInvalid={e => e.target.setCustomValidity('Tên loại sách không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control" onChange={handleTen} /><br />
                <label><strong>Kinh phí</strong> <span style={{ color: 'red' }}>*</span></label>
                <select className="form-control" style={{ border: '1px solid black' }}
                    onChange={handleDang}>
                    <option value={true}>Sách cuốn</option>
                    <option value={false}>Sách file</option>
                </select><br />
                <button className="btn btn-success form-control">Xác nhận thêm</button>
            </form>
        </div>
    )
}
export default ThemLoaiSach;
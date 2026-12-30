import { useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function ThemNhaXuatBan() {
    const [tennxb, setTennxb] = useState('');
    const navigate = useNavigate();
    const handleTen = (e) => {
        e.preventDefault();
        setTennxb(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn thêm nhà xuất bản này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thêm',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post('Nhaxuatban', {
                    tennxb: tennxb
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlynhaxuatban');
                toast.success("Thêm nhà xuất bản thành công!", {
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
            <h1 style={{ fontWeight: 'bold' }}>THÊM NHÀ XUẤT BẢN</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Tên nhà xuất bản</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập tên nhà xuất bản"
                    required
                    onInvalid={e => e.target.setCustomValidity('Tên nhà xuất bản không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control" onChange={handleTen} /><br />
                <button className="btn btn-success form-control">Xác nhận thêm</button>
            </form>
        </div>
    )
}
export default ThemNhaXuatBan;
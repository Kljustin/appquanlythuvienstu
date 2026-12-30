import { useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function ThemTacGia() {
    const [tentg, setTentg] = useState('');
    const [namsinh, setNamsinh] = useState('');
    const [thongtin, setThongtin] = useState('');
    const navigate = useNavigate();
    const handleTen = (e) => {
        e.preventDefault();
        setTentg(e.target.value);
    }
    const handleNam = (e) => {
        e.preventDefault();
        setNamsinh(e.target.value);
    }
    const handleTT = (e) => {
        e.preventDefault();
        setThongtin(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn thêm tác giả này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thêm',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post('Tacgia', {
                    tentg: tentg,
                    namsinh: namsinh,
                    thongtin: thongtin
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlytacgia');
                toast.success("Thêm tác giả thành công!", {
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
            <h1 style={{ fontWeight: 'bold' }}>THÊM TÁC GIẢ</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Tên tác giả</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập tên tác giả"
                    required
                    onInvalid={e => e.target.setCustomValidity('Tên tác giả không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control" onChange={handleTen} /><br />
                <label><strong>Năm sinh - (năm mất)</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập năm sinh - năm mất"
                    required
                    onInvalid={e => e.target.setCustomValidity('Năm sinh không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control" onChange={handleNam} /><br />
                <label><strong>Thông tin ngắn</strong></label>
                <textarea style={{ border: '1px solid black', height: '100px' }}
                    placeholder="Nhập thông tin tác giả"
                    className="form-control" onChange={handleTT} /><br />
                <button className="btn btn-success form-control">Xác nhận thêm</button>
            </form>
        </div>
    )
}
export default ThemTacGia;
import { useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function ThemNhaCungCap() {
    const [tenncc, setTenncc] = useState('');
    const [kinhphi, setKinhphi] = useState(0);
    const navigate = useNavigate();
    const handleTen = (e) => {
        e.preventDefault();
        setTenncc(e.target.value);
    }
    const handleKP = (e) => {
        e.target.value < 0 ? setKinhphi(0) : setKinhphi(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn thêm danh mục này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thêm',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post('Nhacungcap', {
                    tenncc: tenncc,
                    kinhphi: kinhphi,
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlynhacungcap');
                toast.success("Thêm nhà cung cấp thành công!", {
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
            <h1 style={{ fontWeight: 'bold' }}>THÊM NHÀ CUNG CẤP</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Tên nhà cung cấp</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập tên nhà cung cấp"
                    required
                    onInvalid={e => e.target.setCustomValidity('Tên nhà cung cấp không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control" onChange={handleTen} /><br />
                <label><strong>Kinh phí</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    required
                    value={kinhphi}
                    onInvalid={e => e.target.setCustomValidity('Kinh phí không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control"
                    onChange={handleKP} /><br />
                <button className="btn btn-success form-control">Xác nhận thêm</button>
            </form>
        </div>
    )
}
export default ThemNhaCungCap;
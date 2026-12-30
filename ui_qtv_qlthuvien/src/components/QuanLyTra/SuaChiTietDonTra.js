import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"
import Api from "../Api/Api";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function SuaChiTietDonTra() {
    const { state } = useLocation();
    const { masach, matra } = state || {};
    const [ttrang, setTtrang] = useState('');
    const navigate = useNavigate();
    const handleTT = (e) => {
        e.preventDefault();
        setTtrang(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn thêm tình trạng sách này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thêm',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post(`Trasach/ttsach/${matra}/${masach}?tinhtrangsach=${ttrang}`, {}, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                const ma = matra;
                navigate('/quanlytra/chitietdontra', { state: { ma } });
                toast.success("Thêm tình trạng sách thành công!", {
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
            <h1 style={{ fontWeight: 'bold' }}>Thêm/thay đổi tình trạng</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Tình trạng sách</strong></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập tình trạng sách"
                    className="form-control"
                    onChange={handleTT} /><br />
                <button className="btn btn-success form-control">Xác nhận</button>
            </form>
        </div>
    )
}
export default SuaChiTietDonTra;
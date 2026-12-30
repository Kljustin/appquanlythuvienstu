import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function SuaHinhQC() {
    const location = useLocation();
    const { ma } = location.state || '';
    const [file, setFile] = useState('');
    const navigate = useNavigate();
    const handleFile = (e) => {
        setFile(e.target.files[0]);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('maqc', ma);
        formData.append('hinhanh', file)
        const result = await Swal.fire({
            title: 'Xác nhận sửa',
            text: "Bạn có chắc chắn muốn sửa hình quảng cáo này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Sửa',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post(`Quangcao/chinhhinh`, formData);
                navigate('/quanlyquangcao/chitietquangcao', { state: { ma } })
                toast.success("Sửa hình quảng cáo thành công!", {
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
        else {
            toast.info('Bạn đã hủy xác nhận!', {
                autoClose: 5000
            });
        }
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>SỬA HÌNH QUẢNG CÁO</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Hình ảnh quảng cáo</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="file" style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Hình ảnh banner không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control"
                    onChange={handleFile} /><br />
                <button className="btn btn-success form-control">Xác nhận sửa</button>
            </form>
        </div>
    )
}
export default SuaHinhQC;
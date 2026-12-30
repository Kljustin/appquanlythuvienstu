import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function SuaTenQC() {
    const location = useLocation();
    const { ma } = location.state || '';
    const [loading, setLoading] = useState(true);
    const [tenqc, setTenqc] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Quangcao/${ma}`);
                const data = response.data;
                setTenqc(data.tenqc);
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
            finally {
                setLoading(false);
            }
        }
        getData();
    }, [ma]);
    const handleTen = (e) => {
        setTenqc(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận sửa',
            text: "Bạn có chắc chắn muốn sửa tên quảng cáo này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Sửa',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post(`Quangcao/suatenqc?maqc=${ma}&tenqc=${tenqc}`);
                navigate('/quanlyquangcao/chitietquangcao', { state: { ma } })
                toast.success("Sửa tên quảng cáo thành công!", {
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
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>SỬA TÊN QUẢNG CÁO</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Tên quảng cáo</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập tên quảng cáo"
                    required
                    value={tenqc}
                    onInvalid={e => e.target.setCustomValidity('Tên quảng cáo không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control"
                    onChange={handleTen} /><br />
                <button className="btn btn-success form-control">Xác nhận sửa</button>
            </form>
        </div>
    )
}
export default SuaTenQC;
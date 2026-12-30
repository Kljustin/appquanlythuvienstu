import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function SuaTacGia() {
    const location = useLocation();
    const { ma } = location.state || '';
    const [loading, setLoading] = useState(true);
    const [tentg, setTentg] = useState('');
    const [namsinh, setNamsinh] = useState('');
    const [thongtin, setThongtin] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Tacgia/chitiet/${ma}`);
                const data = response.data;
                setTentg(data.tentg);
                setNamsinh(data.namsinh);
                setThongtin(data.thongtin);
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
        setTentg(e.target.value);
    }
    const handleNam = (e) => {
        setNamsinh(e.target.value);
    }
    const handleTT = (e) => {
        setThongtin(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận sửa',
            text: "Bạn có chắc chắn muốn sửa tác giả này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Sửa',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.put(`Tacgia/${ma}`, {
                    tentg: tentg,
                    namsinh: namsinh,
                    thongtin: thongtin
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlytacgia');
                toast.success("Sửa tác giả thành công!", {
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
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>SỬA TÁC GIẢ {ma}</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Tên tác giả</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập tên tác giả"
                    required
                    value={tentg}
                    onInvalid={e => e.target.setCustomValidity('Tên tác giả không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control"
                    onChange={handleTen} /><br />
                <label><strong>Năm sinh - (năm mất)</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập năm sinh - năm mất"
                    required
                    value={namsinh}
                    onInvalid={e => e.target.setCustomValidity('Năm sinh không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control"
                    onChange={handleNam} /><br />
                <label><strong>Thông tin ngắn</strong></label>
                <textarea style={{ border: '1px solid black', height: '100px' }}
                    placeholder="Nhập thông tin tác giả"
                    value={thongtin}
                    className="form-control"
                    onChange={handleTT} /><br />
                <button className="btn btn-success form-control">Xác nhận sửa</button>
            </form>
        </div>
    )
}
export default SuaTacGia;
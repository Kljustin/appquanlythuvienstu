import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function SuaDanhMuc() {
    const location = useLocation();
    const { ma } = location.state || '';
    const [loading, setLoading] = useState(true);
    const [tendm, setTendm] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Danhmuc/${ma}`);
                const data = response.data;
                setTendm(data.tendm);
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
        e.preventDefault();
        setTendm(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận sửa',
            text: "Bạn có chắc chắn muốn sửa danh mục này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Sửa',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.put(`Danhmuc/${ma}`, {
                    tendm: tendm
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlydanhmuc');
                toast.success("Sửa danh mục thành công!", {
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
            <h1 style={{ fontWeight: 'bold' }}>SỬA DANH MỤC {ma}</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Tên danh mục</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập tên danh mục"
                    required
                    value={tendm}
                    onInvalid={e => e.target.setCustomValidity('Tên danh mục không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control"
                    onChange={handleTen} /><br />
                <button className="btn btn-success form-control">Xác nhận sửa</button>
            </form>
        </div>
    )
}
export default SuaDanhMuc;
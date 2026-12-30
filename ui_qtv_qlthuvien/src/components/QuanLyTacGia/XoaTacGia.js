import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function XoaTacGia() {
    const location = useLocation();
    const { ma } = location.state || '';
    const [item, setItem] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Tacgia/chitietxoa/${ma}`);
                setItem(response.data);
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
    });
    const handleXoa = async (ma) => {
        const result = await Swal.fire({
            title: 'Xác nhận xóa',
            text: "Bạn có chắc chắn muốn xóa tác giả này?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: 'red',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.delete(`Tacgia/${ma}`, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate("/quanlytacgia");
                toast.success("Xóa tác giả thành công!", {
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
            toast.error("Bạn đã hủy xác nhận!", {
                autoClose: 5000 // 5 giây
            });
        }
    }
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>
                {item.cothexoa ? 'Bạn có đồng ý thao tác xóa?' : 'Bạn không thể thực hiện thao tác xóa!'}
            </h1>
            <table className="table table-bordered table-striped">
                <tbody>
                    <tr>
                        <td style={{ width: '50%' }}><strong>Mã tác giả</strong></td>
                        <td>{item.matg}</td>
                    </tr>
                    <tr>
                        <td><strong>Tên tác giả</strong></td>
                        <td>{item.tentg}</td>
                    </tr>
                    <tr>
                        <td><strong>Năm sinh</strong></td>
                        <td>{item.namsinh}</td>
                    </tr>
                    <tr>
                        <td><strong>Thông tin</strong></td>
                        <td>{item.thongtin}</td>
                    </tr>
                </tbody>
            </table>
            <button className="btn btn-danger form-control" onClick={() => handleXoa(item.matg)}>Xác nhận xóa</button>
        </div>
    )
}
export default XoaTacGia;
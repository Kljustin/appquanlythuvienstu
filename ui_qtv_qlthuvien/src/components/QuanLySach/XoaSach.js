import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useLocation, useNavigate } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function XoaSach() {
    const location = useLocation();
    const { ma } = location.state ?? '';
    const [loading, setLoading] = useState(true);
    const [item, setItem] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Sach/chitietxoa/${ma}`);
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
    }, [ma]);
    const handleXoa = async () => {
        const result = await Swal.fire({
            title: 'Xác nhận xóa',
            text: "Bạn có chắc chắn muốn xóa sách này?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: 'red',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.delete(`Sach/${ma}`, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlysach');
                toast.success("Xóa sách thành công!", {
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
                {
                    item.cothexoa ? 'Bạn có đồng ý xóa?' : 'Bạn không thể thực hiện thao tác xóa'
                }
            </h1>
            <table className="table table-bordered table-striped">
                <tbody>
                    <tr>
                        <th style={{ width: '30%' }}>Mã sách</th>
                        <td>{item.masach}</td>
                    </tr>
                    <tr>
                        <th>Tên sách</th>
                        <td>{item.tensach}</td>
                    </tr>
                    <tr>
                        <th>Mô tả</th>
                        <td>{item.mota}</td>
                    </tr>
                    <tr>
                        <th>Số lượng</th>
                        <td>{item.soluong}</td>
                    </tr>
                    <tr>
                        <th>Lượng tồn</th>
                        <td>{item.luongton}</td>
                    </tr>
                    <tr>
                        <th>Đơn giá</th>
                        <td>{item.dongia}</td>
                    </tr>
                    <tr>
                        <th>Mã ISBN</th>
                        <td>{item.isbn}</td>
                    </tr>
                    <tr>
                        <th>Ngày phát hành</th>
                        <td>{item.ngayph}</td>
                    </tr>
                    <tr>
                        <th>Trạng thái phát hành sách</th>
                        <td>{item.phathanh ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đã phát hành</div>
                            : <div style={{ fontWeight: 'bold', color: 'red' }}>Chưa phát hành</div>}</td>
                    </tr>
                    <tr>
                        <th>Công khai</th>
                        <td>{item.congkhai ? <div style={{ fontWeight: 'bold', color: 'green' }}>Công khai bán</div>
                            : <div style={{ fontWeight: 'bold', color: 'red' }}>Không công khai</div>}</td>
                    </tr>
                    <tr>
                        <th>Trạng thái hàng</th>
                        <td>{item.trangthai ? <div style={{ fontWeight: 'bold', color: 'green' }}>Còn hàng</div>
                            : <div style={{ fontWeight: 'bold', color: 'red' }}>Ít hơn tồn</div>}</td>
                    </tr>
                    <tr>
                        <th>Ghi chú</th>
                        <td>{item.ghichu}</td>
                    </tr>
                </tbody>
            </table>
            {
                item.cothexoa ?
                    <button className="form-control btn btn-danger" onClick={handleXoa}>Xác nhận xóa</button>
                    :
                    null
            }
        </div>
    )
}
export default XoaSach;
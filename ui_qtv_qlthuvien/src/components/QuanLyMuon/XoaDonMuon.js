import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function XoaDonMuon() {
    const location = useLocation();
    const { ma } = location.state || '';
    const [item, setItem] = useState([]);
    const [dsct, setDsct] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Muonsach/${ma}`);
                const response1 = await Api.get(`Muonsach/chitiet/${ma}`);
                setItem(response.data);
                setDsct(response1.data);
            }
            catch (err) { }
            finally {
                setLoading(false);
            }
        }
        getData();
    });
    const handleXoa = async (ma) => {
        const result = await Swal.fire({
            title: 'Xác nhận xóa',
            text: "Bạn có chắc chắn muốn xóa đơn mượn này?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: 'red',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.delete(`Muonsach/${ma}`, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate("/quanlymuon");
                toast.success("Xóa đơn mượn thành công!", {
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
                Bạn có đồng ý xóa tất cả?
            </h1>
            <table className="table table-bordered table-striped">
                <tbody>
                    <tr>
                        <td style={{ width: '50%' }}><strong>Mã đơn mượn</strong></td>
                        <td>{item.mamuon}</td>
                    </tr>
                    <tr>
                        <td><strong>Ngày mượn</strong></td>
                        <td>{item.ngaymuon}</td>
                    </tr>
                    <tr>
                        <td><strong>Mã người dùng</strong></td>
                        <td>{item.mand}</td>
                    </tr>
                    <tr>
                        <td><strong>Tên người dùng</strong></td>
                        <td>{item.tennd}</td>
                    </tr>
                    <tr>
                        <td><strong>Ghi chú</strong></td>
                        <td>{item.ghichu}</td>
                    </tr>
                </tbody>
            </table>
            <div>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th>Mã sách</th>
                            <th>Tên sách</th>
                            <th>Số lượng</th>
                            <th>Ngày trả</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            dsct.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.masach}</td>
                                    <td>{item.tensach}</td>
                                    <td>{item.soluong}</td>
                                    <td>{item.ngaytra}</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
            <button className="btn btn-danger form-control" onClick={() => handleXoa(item.mamuon)}>Xác nhận xóa</button>
        </div>
    )
}
export default XoaDonMuon;
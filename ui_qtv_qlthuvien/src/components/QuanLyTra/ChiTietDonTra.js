import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function ChiTietDonTra() {
    const location = useLocation();
    const { ma } = location.state || '';
    const [item, setItem] = useState([]);
    const [dsct, setDsct] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Trasach/${ma}`);
                const response1 = await Api.get(`Trasach/chitiet/${ma}`);
                setItem(response.data);
                setDsct(response1.data);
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
    const handleXNTra = async (masach) => {
        const result = await Swal.fire({
            title: 'Xác nhận trả sách',
            text: "Bạn có chắc chắn muốn xác nhận trả?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Trả',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.get(`Muonsach/xacnhantra/${ma}/${masach}`, {
                    headers: { 'Content-Type': 'application/json' }
                });
                toast.success("Xác nhận trả thành công!", {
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
    const handleTTS = (matra, masach) => {
        navigate('/quanlytra/chitietdontra/suachitietdontra', { state: { masach, matra } });
    }
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>

            <h1 style={{ fontWeight: 'bold' }}>
                Chi tiết đơn trả
            </h1>
            <table className="table table-bordered table-striped">
                <tbody>
                    <tr>
                        <th style={{ width: '50%' }}>Mã đơn trả</th>
                        <td>{item.matra}</td>
                    </tr>
                    <tr>
                        <th>Tên người mượn</th>
                        <td>{item.tennd}</td>
                    </tr>
                    <tr>
                        <th>Số lượng sách trong đơn</th>
                        <td>{item.soluong}</td>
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
                            <th>Trạng thái</th>
                            <th>Trạng thái trả</th>
                            <th>Tình trạng sách</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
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
                                    <td>{item.trangthai ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đã trả</div> :
                                        <div style={{ fontWeight: 'bold', color: 'red' }}>Đang mượn</div>}</td>
                                    <td>{item.trangthaitra ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đúng hạn</div> :
                                        <div style={{ fontWeight: 'bold', color: 'red' }}>Quá hạn</div>}</td>
                                    <td>{item.tinhtrangsach}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        {
                                            item.trangthai ?
                                                <button className="btn" disabled style={{ backgroundColor: 'lightgray' }}>Đã trả</button>
                                                :
                                                <button className="btn btn-success"
                                                    onClick={() => handleXNTra(item.masach)}>Xác nhận trả</button>
                                        }
                                        <br /><button className="btn btn-primary"
                                            onClick={() => handleTTS(item.matra, item.masach)}>Thêm/thay đổi tình trạng sách</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default ChiTietDonTra;
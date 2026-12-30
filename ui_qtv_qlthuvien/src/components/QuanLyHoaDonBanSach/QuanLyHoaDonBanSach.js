import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function QuanLyHoaDonBanSach() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [date, setDate] = useState('');
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Bansach');
                setDs(response.data);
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
    }, []);
    const handleThem = () => {
        navigate("/quanlyhoadonbansach/themhoadonbansach");
    }
    const handleXoa = (ma) => {
        navigate('/quanlyhoadonbansach/xoahoadonbansach', { state: { ma } })
    }
    const handleSua = (ma) => {
        navigate('/quanlyhoadonbansach/suahoadonbansach', { state: { ma } });
    }
    const handleNgay = (e) => {
        e.preventDefault();
        setDate(e.target.value);
    }
    const handleTim = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (date === '') {
                const kq = await Api.get('Bansach');
                setDs(kq.data);
            }
            else {
                const kq = await Api.get(`Bansach/timkiem/${date}`);
                setDs(kq.data);
            }
        }
        catch (err) {
            toast.error("Lỗi khi tìm kiếm!", {
                autoClose: 5000
            });
        }
        finally {
            setLoading(false);
        }
    }
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>QUẢN LÝ HÓA ĐƠN BÁN SÁCH</h1>
            <form onSubmit={handleTim}>
                <table className="table table-borderless">
                    <tbody>
                        <tr>
                            <td style={{ width: '80%' }}>
                                <input type="date" className="form-control"
                                    style={{ border: '1px solid black', height: '38px' }}
                                    value={date}
                                    onChange={handleNgay} />
                            </td>
                            <td>
                                <button className="btn btn-danger form-control">Tìm kiếm</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>
            <button className="btn btn-success" onClick={handleThem}>Thêm đơn bán mới</button><br /><br />
            <div style={{
                height: '500px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark"  style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã bán</th>
                            <th>Ngày bán</th>
                            <th>Thành tiền</th>
                            <th>Phương thức thanh toán</th>
                            <th>Trạng thái thanh toán</th>
                            <th>Ghi chú</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.maban}</td>
                                    <td>{item.ngayban}</td>
                                    <td>{item.thanhtien}</td>
                                    <td>{item.tenpttt}</td>
                                    <td>{item.trthaitt ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đã thanh toán</div>
                                        : <div style={{ fontWeight: 'bold', color: 'red' }}>Chưa thanh toán</div>}</td>
                                    <td>{item.ghichu}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        {
                                            item.trthaitt ? null :
                                                <>
                                                    <button className="btn btn-danger"
                                                        onClick={() => handleXoa(item.maban)}>Xóa</button><br />
                                                </>
                                        }
                                        <button className="btn btn-primary"
                                            onClick={() => handleSua(item.maban)}>Sửa</button>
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
export default QuanLyHoaDonBanSach;
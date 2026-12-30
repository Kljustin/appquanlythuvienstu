import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function QuanLyNhaXuatBan() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Nhaxuatban');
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
        navigate("/quanlynhaxuatban/themnhaxuatban");
    }
    const handleXoa = (ma) => {
        navigate('/quanlynhaxuatban/xoanhaxuatban', { state: { ma } })
    }
    const handleSua = (ma) => {
        navigate('/quanlynhaxuatban/suanhaxuatban', { state: { ma } })
    }
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>QUẢN LÝ NHÀ XUẤT BẢN</h1>
            <button className="btn btn-success" onClick={handleThem}>Thêm nhà xuất bản mới</button><br /><br />
            <div style={{
                height: '595px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã nhà xuất bản</th>
                            <th>Tên nhà xuất bản</th>
                            <th>Số lượng sách cuốn</th>
                            <th>Số lượng sách file</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.manxb}</td>
                                    <td>{item.tennxb}</td>
                                    <td>{
                                        item.soluongsachcuon > 0 ? <div style={{ color: 'green', fontWeight: 'bold' }}>{item.soluongsachcuon} cuốn</div>
                                            : <div style={{ color: '#b5b5b5', fontWeight: 'bold' }}>Trống</div>
                                    }</td>
                                    <td>{item.soluongsachfile > 0 ? <div style={{ color: 'green', fontWeight: 'bold' }}>{item.soluongsachfile} file</div>
                                        : <div style={{ color: '#b5b5b5', fontWeight: 'bold' }}>Trống</div>
                                    }</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <button className="btn btn-danger"
                                            onClick={() => handleXoa(item.manxb)}>Xóa</button><br />
                                        <button className="btn btn-primary"
                                            onClick={() => handleSua(item.manxb)}>Sửa</button>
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
export default QuanLyNhaXuatBan;
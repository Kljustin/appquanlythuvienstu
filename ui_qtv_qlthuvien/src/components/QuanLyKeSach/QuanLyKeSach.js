import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ThanhLoading from "../ThanhLoading/ThanhLoading";

function QuanLyKeSach() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Kesach');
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
        navigate("/quanlykesach/themkesach");
    }
    const handleXoa = (ma) => {
        navigate('/quanlykesach/xoakesach', { state: { ma } })
    }
    if (loading) {
        return <ThanhLoading/>;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>QUẢN LÝ KỆ SÁCH</h1>
            <button className="btn btn-success" onClick={handleThem}>Thêm kệ sách mới</button><br /><br />
            <div style={{
                height: '600px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-bordered">
                    <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã kệ sách</th>
                            <th>Tên kệ sách</th>
                            <th>Số lượng sách cuốn</th>
                            <th>Số lượng sách file</th>
                            <th style={{ textAlign: 'center' }}>Tồn tại sách</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.map((item, index) => (
                                <tr key={index} style={item.soluongsachcuon > 0 || item.soluongsachfile > 0 ? { backgroundColor: 'white' } : { backgroundColor: '#f2f2f2' }}>
                                    <td>
                                        {item.makesach}
                                    </td>
                                    <td>
                                        {item.tenkesach}
                                    </td>
                                    <td>{
                                        item.soluongsachcuon > 0 ? <div style={{ color: 'green', fontWeight: 'bold' }}>{item.soluongsachcuon} cuốn</div>
                                            : <div style={{ color: '#b5b5b5', fontWeight: 'bold' }}>Trống</div>
                                    }</td>
                                    <td>{item.soluongsachfile > 0 ? <div style={{ color: 'green', fontWeight: 'bold' }}>{item.soluongsachfile} file</div>
                                        : <div style={{ color: '#b5b5b5', fontWeight: 'bold' }}>Trống</div>
                                    }</td>
                                    <td style={{ textAlign: 'center' }}>
                                        {item.soluongsachcuon > 0 || item.soluongsachfile > 0 ?
                                            <div>✅</div>
                                            : <div>❌</div>
                                        }
                                    </td>
                                    <td style={{ textAlign: 'center' }}>
                                        <button className="btn btn-danger"
                                            onClick={() => handleXoa(item.makesach)}>Xóa</button>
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
export default QuanLyKeSach;
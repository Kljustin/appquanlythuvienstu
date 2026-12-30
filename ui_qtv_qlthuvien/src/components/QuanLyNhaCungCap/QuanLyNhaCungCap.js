import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function QuanLyNhaCungCap() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [ten, setTen] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Nhacungcap');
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
        navigate("/quanlynhacungcap/themnhacungcap");
    }
    const handleXoa = (ma) => {
        navigate('/quanlynhacungcap/xoanhacungcap', { state: { ma } })
    }
    const handleSua = (ma) => {
        navigate('/quanlynhacungcap/suanhacungcap', { state: { ma } })
    }
    const handleTentim = (e) => {
        e.preventDefault();
        setTen(e.target.value);
    }
    const handleTim = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (ten === '') {
                const kq = await Api.get('Nhacungcap');
                setDs(kq.data);
            }
            else {
                const kq = await Api.get(`Nhacungcap/timkiem?tenncc=${ten}`);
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
            <h1 style={{ fontWeight: 'bold' }}>QUẢN LÝ NHÀ CUNG CẤP</h1>
            <form onSubmit={handleTim}>
                <table className="table table-borderless">
                    <tbody>
                        <tr>
                            <td style={{ width: '80%' }}>
                                <input type="text" className="form-control"
                                    style={{ border: '1px solid black', height: '45px' }}
                                    value={ten}
                                    onChange={handleTentim} />
                            </td>
                            <td>
                                <button className="btn btn-danger form-control">Tìm kiếm</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>
            <button className="btn btn-success" onClick={handleThem}>Thêm nhà cung cấp mới</button><br /><br />
            <div style={{
                height: '510px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã nhà cung cấp</th>
                            <th>Tên nhà cung cấp</th>
                            <th>Kinh phí</th>
                            <th>Tổng số sách</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.mancc}</td>
                                    <td>{item.tenncc}</td>
                                    <td>{item.kinhphi}</td>
                                    <td>{item.soluong}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <button className="btn btn-danger"
                                            onClick={() => handleXoa(item.mancc)}>Xóa</button><br />
                                        <button className="btn btn-primary"
                                            onClick={() => handleSua(item.mancc)}>Sửa</button>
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
export default QuanLyNhaCungCap;
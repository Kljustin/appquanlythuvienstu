import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ThanhLoading from "../ThanhLoading/ThanhLoading";

function QuanLyDanhMuc() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [ten, setTen] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Danhmuc');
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
        navigate("/quanlydanhmuc/themdanhmuc");
    }
    const handleXoa = (ma) => {
        navigate('/quanlydanhmuc/xoadanhmuc', { state: { ma } })
    }
    const handleSua = (ma) => {
        navigate('/quanlydanhmuc/suadanhmuc', { state: { ma } })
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
                const kq = await Api.get('Danhmuc');
                setDs(kq.data);
            }
            else {
                const kq = await Api.get(`Danhmuc/timkiem?tendm=${encodeURIComponent(ten)}`);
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
        return <ThanhLoading/>;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>QUẢN LÝ DANH MỤC</h1>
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
            <button className="btn btn-success" onClick={handleThem}>Thêm danh mục mới</button><br /><br />
            <div style={{
                height: '510px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-bordered">
                    <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã danh mục</th>
                            <th>Tên danh mục</th>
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
                                    <td>{item.madm}</td>
                                    <td>{item.tendm}</td>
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
                                            onClick={() => handleXoa(item.madm)}>Xóa</button><br />
                                        <button className="btn btn-primary"
                                            onClick={() => handleSua(item.madm)}>Sửa</button>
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
export default QuanLyDanhMuc;
import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function QuanLyMuon() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [ten, setTen] = useState('');
    const navigate = useNavigate();
    const [date, setDate] = useState('');
    const [ngaybd, setNgaybd] = useState('');
    const [ngaykt, setNgaykt] = useState('');
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Muonsach');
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
        navigate("/quanlymuon/themdonmuon");
    }
    const handleXoa = (ma) => {
        navigate('/quanlymuon/xoadonmuon', { state: { ma } })
    }
    const handleSua = (ma) => {
        navigate('/quanlymuon/suadonmuon', { state: { ma } })
    }
    const handleTentim = (e) => {
        e.preventDefault();
        setTen(e.target.value);
    }
    const handleNgay = (e) => {
        e.preventDefault();
        setDate(e.target.value);
    }
    const handleTim = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (ten === '') {
                const kq = await Api.get('Muonsach');
                setDs(kq.data);
            }
            else {
                const kq = await Api.post(`Muonsach/timkiemten?mand=${ten}`);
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
    const handleTimngay = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (date === '') {
                const kq = await Api.get('Muonsach');
                setDs(kq.data);
            }
            else {
                const kq = await Api.get(`Muonsach/timkiem/${date}`);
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
    const handleLoc = async () => {
        if (ngaybd === '') {
            toast.warning('Ngày bắt đầu lọc không được để trống!', {
                autoClose: 5000
            })
            return;
        }
        if (ngaykt === '') {
            toast.warning('Ngày kết thúc lọc không được để trống!', {
                autoClose: 5000
            })
            return;
        }
        if (new Date(ngaybd) > new Date(ngaykt)) {
            toast.warning('Ngày kết thúc phải lớn hơn ngày bắt đầu!', {
                autoClose: 5000
            })
            return;
        }
        try {
            const res = await Api.post('Muonsach/locdsmuon', {
                ngaybd: ngaybd,
                ngaykt: ngaykt
            });
            setDs(res.data);
            toast.success('Lọc thông tin thành công!', {
                autoClose: 5000
            })
        }
        catch {
            toast.error('Lỗi lọc dữ liệu, vui lòng thử lại sau!', {
                autoClose: 5000
            })
        }
    }
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>QUẢN LÝ MƯỢN</h1>
            <div style={{fontWeight:'bold'}}>Tìm kiếm theo mã người dùng</div>
            <form onSubmit={handleTim}>
                <table style={{ width: '100%' }}>
                    <tbody>
                        <tr>
                            <td style={{ width: '80%' }}>
                                <input type="text" className="form-control"
                                    style={{ border: '1px solid black', height: '100%' }}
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
            <div style={{fontWeight:'bold'}}>Tìm kiếm theo ngày</div>
            <form onSubmit={handleTimngay}>
                <table style={{ width: '100%' }}>
                    <tbody>
                        <tr>
                            <td style={{ width: '80%' }}>
                                <input type="date" className="form-control"
                                    style={{ border: '1px solid black', height: '100%' }}
                                    value={date}
                                    onChange={handleNgay} />
                            </td>
                            <td>
                                <button className="btn btn-danger form-control">Tìm kiếm</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form><br/>
            <div>
                <table style={{ width: '100%' }}>
                    <tbody>
                        <tr>
                            <td>
                                <th>Từ ngày</th>
                                <input type="date" className="form-control" style={{ border: '1px solid black' }}
                                    onChange={(e) => setNgaybd(e.target.value)} />
                            </td>
                            <td>
                                <th>Đến ngày</th>
                                <input type="date" className="form-control" style={{ border: '1px solid black' }}
                                    onChange={(e) => setNgaykt(e.target.value)} />
                            </td>
                        </tr>
                    </tbody>
                </table>
                <button className="btn btn-primary form-control" onClick={handleLoc} style={{ margin: '10px 0px' }}>Lọc</button>
            </div>
            <button className="btn btn-success" onClick={handleThem} style={{margin:'10px 0px'}}>Thêm đơn mượn</button>
            <div style={{
                height: '310px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã đơn mượn</th>
                            <th>Ngày mượn</th>
                            <th>Mã người dùng</th>
                            <th>Tên người dùng</th>
                            <th>Ghi chú</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.mamuon}</td>
                                    <td>{item.ngaymuon}</td>
                                    <td>{item.mand}</td>
                                    <td>{item.tennd}</td>
                                    <td>{item.ghichu}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <button className="btn btn-danger"
                                            onClick={() => handleXoa(item.mamuon)}>Xóa</button><br />
                                        <button className="btn btn-primary"
                                            onClick={() => handleSua(item.mamuon)}>Chi tiết</button>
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
export default QuanLyMuon;
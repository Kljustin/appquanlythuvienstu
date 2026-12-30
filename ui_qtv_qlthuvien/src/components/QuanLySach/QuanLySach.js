import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";
import Swal from "sweetalert2";

function QuanLySach() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [ten, setTen] = useState('');
    const navigate = useNavigate();
    const [loc, setLoc] = useState('1');
    const [namxb, setNamxb] = useState(2025);
    const [thnhap, setThnhap] = useState(1);

    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Sach');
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
        navigate("/quanlysach/themsach");
    }
    const handleXoa = (ma) => {
        navigate('/quanlysach/xoasach', { state: { ma } })
    }
    const handleSua = (ma) => {
        navigate('/quanlysach/suasach', { state: { ma } })
    }
    const handleTentim = (e) => {
        e.preventDefault();
        setTen(e.target.value);
    }
    const handleCT = (ma) => {
        navigate('/quanlysach/chitietsach', { state: { ma } })
    }
    const handleLoc = (e) => {
        setLoc(e.target.value);
    }
    const handleTim = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (ten === '') {
                const kq = await Api.get('Sach');
                setDs(kq.data);
            }
            else {
                const kq = await Api.post(`Sach/timkiem?tensach=${ten}`);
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
    const handleNamxb = (e) => {
        setNamxb(e.target.value);
    }
    const handleThnhap = (e) => {
        setThnhap(e.target.value);
    }
    const handleTHLoc = async () => {
        if (loc === '1') {
            try {
                const response = await Api.post(`Sach/locthnhap?thangnhap=${thnhap}`, {}, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                setDs(response.data);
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
            try {
                const response = await Api.post(`Sach/locnamxb?namxb=${namxb}`, {}, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                setDs(response.data);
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
        console.log(thnhap ?? '', namxb ?? '')
    }
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>QUẢN LÝ SÁCH</h1>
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
            <button className="btn btn-success" onClick={handleThem}>Thêm sách mới</button><br />
            <div>
                <table className="table table-borderless">
                    <tbody>
                        <tr>
                            <td>
                                <label>Lọc theo</label>
                                <select className="form-control" value={loc}
                                    style={{ border: '1px solid black' }}
                                    onChange={handleLoc}>
                                    <option value={1}>Tháng nhập</option>
                                    <option value={2}>Năm xuất bản</option>
                                </select>
                            </td>
                            {
                                loc === '1' ?
                                    <td>
                                        <label>Tháng nhập</label>
                                        <select className="form-control"
                                            style={{ border: '1px solid black' }}
                                            onChange={handleThnhap}>

                                            {Array.from({ length: 12 }, (_, i) => (
                                                <option key={i} value={i + 1}>Tháng {i + 1}</option>
                                            ))}
                                        </select>
                                    </td>
                                    :
                                    <td>
                                        <label>Năm xuất bản</label>
                                        <select className="form-control"
                                            style={{ border: '1px solid black' }} onChange={handleNamxb}>
                                            {Array.from({ length: 15 }, (_, i) => (
                                                <option key={i} value={new Date().getFullYear() - i}>Năm {new Date().getFullYear() - i}</option>
                                            ))}
                                            <option value={2000}>Cũ hơn</option>
                                        </select>
                                    </td>
                            }
                            <td>
                                <label>Thao tác</label>
                                <button className="btn btn-primary form-control"
                                    onClick={handleTHLoc}>Lọc</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div style={{
                height: '410px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã sách</th>
                            <th>Tên sách</th>
                            <th>Số lượng</th>
                            <th>Đơn giá</th>
                            <th>Trạng thái</th>
                            <th>Loại sách</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.masach}</td>
                                    <td>{item.tensach}</td>
                                    <td>{item.soluong}</td>
                                    <td>{item.dongia}</td>
                                    <td>{item.dangsach ?
                                        item.soluong === 0 ?
                                            <div style={{ fontWeight: 'bold' }}>Hết hàng</div> :
                                            item.trangthai ?
                                                <div style={{ color: 'green', fontWeight: 'bold' }}>Còn hàng</div> :
                                                <div style={{ color: 'red', fontWeight: 'bold' }}>Ít hơn tồn</div>
                                        :
                                        <div style={{ color: 'green', fontWeight: 'bold' }}>Còn hàng</div>
                                    }</td>
                                    <td>{item.tenloaisach}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <button className="btn btn-danger form-control"
                                            onClick={() => handleXoa(item.masach)}>Xóa</button><br />
                                        <button className="btn btn-primary form-control"
                                            onClick={() => handleSua(item.masach)}>Sửa</button><br />
                                        <button className="btn btn-warning form-control"
                                            onClick={() => handleCT(item.masach)}>Chi tiết</button>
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
export default QuanLySach;
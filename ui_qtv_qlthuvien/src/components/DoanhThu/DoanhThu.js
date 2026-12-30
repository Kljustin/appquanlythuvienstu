import { useState } from "react";
import Api from "../Api/Api";
import { toast } from "react-toastify";

function DoanhThu() {
    const [yeuto, setYeuto] = useState('1');
    const [kieutg, setKieutg] = useState('1');
    const [cangay, setCangay] = useState('');
    const [thang, setThang] = useState(1);
    const [nam, setNam] = useState(2025);
    const [ds, setDs] = useState([]);
    const [tongthu, setTongthu] = useState(0);
    const handleYeuto = (e) => {
        setYeuto(e.target.value);
    }
    const handleKieutg = (e) => {
        setKieutg(e.target.value);
    }
    const handleThongKedt = async () => {
        if (yeuto === '1') {
            try {
                const response = await Api.get('Thongke/thongkedttrongngay');
                setDs(response.data.danhsach);
                setTongthu(response.data.tongthu);
                toast.success('Thống kê thành công!', {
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
            if (kieutg === '1') {
                if (cangay === '') {
                    toast.error('Vui lòng chọn ngày để thống kê!', {
                        autoClose: 5000
                    });
                    return;
                }
                try {
                    const response = await Api.post(`Thongke/thongkedttheongay?d=${cangay}`);
                    setDs(response.data.danhsach);
                    setTongthu(response.data.tongthu);
                    toast.success('Thống kê thành công!', {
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
            else if (kieutg === '2') {
                try {
                    const response = await Api.post(`Thongke/thongkedttheothang?thang=${thang}&nam=${nam}`);
                    setDs(response.data.danhsach);
                    setTongthu(response.data.tongthu);
                    toast.success('Thống kê thành công!', {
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
            else{
                try {
                    const response = await Api.post(`Thongke/thongkedttheonam?nam=${nam}`);
                    setDs(response.data.danhsach);
                    setTongthu(response.data.tongthu);
                    toast.success('Thống kê thành công!', {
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
        }
    }
    return (
        <div style={{ width: '100%' }}>
            <h1 style={{ fontWeight: 'bold' }}>DOANH THU</h1>
            <div>
                <label>Chọn yếu tố</label>
                <select className="form-control" value={yeuto} onChange={handleYeuto}
                    style={{ border: '1px solid black' }}>
                    <option value={1}>Trong ngày</option>
                    <option value={2}>Thời gian xác định</option>
                </select>
            </div>
            {yeuto === '2' ?
                <div style={{ width: '100%' }}>
                    <table style={{ width: '100%' }}>
                        <tbody>
                            <tr>
                                <td style={{ width: '50%' }}>
                                    <label>Chọn kiểu thống kê</label>
                                    <select className="form-control"
                                        style={{ border: '1px solid black' }} value={kieutg} onChange={handleKieutg}>
                                        <option value={1}>Theo ngày</option>
                                        <option value={2}>Theo tháng</option>
                                        <option value={3}>Theo năm</option>
                                    </select>
                                </td>
                                {
                                    kieutg === '1' ?
                                        <td>
                                            <label>Chọn ngày</label>
                                            <input type="date" className="form-control" style={{ border: '1px solid black' }}
                                                onChange={(e) => { setCangay(e.target.value) }} />
                                        </td>
                                        : kieutg === '2' ?
                                            <>
                                                <td>
                                                    <label>Chọn tháng</label>
                                                    <select className="form-control"
                                                        style={{ border: '1px solid black' }}
                                                        onChange={(e) => setThang(e.target.value)}
                                                        value={thang}>
                                                        {Array.from({ length: 12 }, (_, i) => (
                                                            <option key={i} value={i + 1}>Tháng {i + 1}</option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td>
                                                    <label>Chọn năm</label>
                                                    <select className="form-control"
                                                        style={{ border: '1px solid black' }}
                                                        onChange={(e) => setNam(e.target.value)}
                                                        value={nam}>
                                                        {Array.from({ length: 15 }, (_, i) => (
                                                            <option key={i} value={new Date().getFullYear() - i}>
                                                                Năm {new Date().getFullYear() - i}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>
                                            </>
                                            : kieutg === '3' ?
                                                <td>
                                                    <label>Chọn năm</label>
                                                    <select className="form-control"
                                                        style={{ border: '1px solid black' }}
                                                        onChange={(e) => setNam(e.target.value)}
                                                        value={nam}>
                                                        {Array.from({ length: 15 }, (_, i) => (
                                                            <option key={i} value={new Date().getFullYear() - i}>Năm {new Date().getFullYear() - i}</option>
                                                        ))}
                                                    </select>
                                                </td>
                                                : null
                                }
                            </tr>
                        </tbody>
                    </table>
                </div>
                :
                null
            }
            <button className="btn btn-primary form-control" style={{ margin: '10px 0px' }}
                onClick={handleThongKedt}>Thống kê</button>
            <div style={{
                height: '410px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã đơn</th>
                            <th>Ngày bán</th>
                            <th>Thành tiền</th>
                            <th>Phương thức thanh toán</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.length > 0 ?
                                ds.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.maban}</td>
                                        <td>{item.ngaybanview}</td>
                                        <td>{item.thanhtien}</td>
                                        <td>{item.tenpttt}</td>
                                    </tr>
                                ))
                                : null
                        }
                    </tbody>
                </table>
            </div>
            <div>
                <h3 style={{
                    fontWeight: 'bold', marginTop: '20px', textAlign: 'right', color: 'red',
                    textDecoration: 'underline'
                }}>Tổng thu: {tongthu} VNĐ</h3>
            </div>
        </div >
    )
}
export default DoanhThu;
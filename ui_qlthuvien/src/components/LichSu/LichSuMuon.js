import { useEffect, useState } from "react";
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function LichSuMuon() {
    const [ls, setLs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [ngaybd, setNgaybd] = useState('');
    const [ngaykt, setNgaykt] = useState('');
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Muonsach/lichsumuon/${sessionStorage.getItem('ma')}`);
                setLs(response.data);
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
    }, [])
    const handleGiahan = async (madon, masach) => {
        try {
            await Api.get(`Muonsach/giahan/${madon}/${masach}`, {
                headers: { 'Content-Type': 'application/json' }
            });
            toast.success('Gia hạn thành công!', {
                autoClose: 5000
            })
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
    const ngayThang = (ngayHet) => {
        const today = new Date().toISOString().split('T')[0];
        const ngayhh = new Date(ngayHet).toISOString().split('T')[0];
        if (ngayhh <= today) {
            return true;
        }
        else {
            return false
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
            const res = await Api.post('Muonsach/lichsumuon/loclichsumuon', {
                ngaybd: ngaybd,
                ngaykt: ngaykt,
                mand: sessionStorage.getItem('ma')
            });
            setLs(res.data);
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
        <div style={{ padding: '30px' }}>
            <h1 style={{ fontWeight: 'bold' }}>LỊCH SỬ MƯỢN SÁCH</h1>
            {
                sessionStorage.getItem('tokendn') ?
                    <>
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
                            <button className="btn btn-primary form-control" onClick={handleLoc} style={{ margin: '10px 0px' }}>Lọc theo ngày mượn</button>
                        </div>
                        <div style={{
                            width: '100%', overflowX: 'auto', height: '400px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                            scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
                        }}>
                            <table style={{ width: '100%' }} className="table table-striped table-bordered">
                                <thead className="table-dark" style={{ position: 'sticky', top: 0 }}>
                                    <tr>
                                        <th>Tên sách</th>
                                        <th>Số lượng</th>
                                        <th>Ngày mượn</th>
                                        <th>Ngày trả</th>
                                        <th>Trạng thái</th>
                                        <th>Gia hạn</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        ls.map((item, index) => (
                                            <tr key={index}>
                                                <td>{item.tensach}</td>
                                                <td>{item.soluong}</td>
                                                <td>{item.ngaymuonview}</td>
                                                <td>{item.ngaytraview}</td>
                                                <td>{item.trangthai ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đã trả</div> :
                                                    <div style={{ fontWeight: 'bold', color: 'red' }}>Đang mượn</div>}</td>
                                                <td>
                                                    {item.trangthai ? null :
                                                        ngayThang(item.ngaytra) ?
                                                            <button className="btn btn-primary form-control"
                                                                onClick={() => handleGiahan(item.mamuon, item.masach)}>Gia hạn</button>
                                                            :
                                                            null}
                                                </td>
                                            </tr>
                                        ))
                                    }
                                </tbody>
                            </table>
                        </div>
                    </>
                    :
                    <div style={{ fontWeight: 'bold', color: 'red' }}>Bạn cần đăng nhập để thực hiện chức năng này!</div>
            }
        </div>
    )
}
export default LichSuMuon;
import { useEffect, useState } from "react";
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function LichSu() {
    const [ls, setLs] = useState([]);
    const [loading, setLoading] = useState(true);
    const url = 'https://localhost:7143';
    const [ngaybd, setNgaybd] = useState('');
    const [ngaykt, setNgaykt] = useState('');
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Lichsu/${sessionStorage.getItem('ma')}`);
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
            const res = await Api.post('Lichsu/loclichsumua', {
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
            <h1 style={{ fontWeight: 'bold' }}>LỊCH SỬ MUA SÁCH</h1>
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
                            <button className="btn btn-primary form-control" onClick={handleLoc} style={{ margin: '10px 0px' }}>Lọc</button>
                        </div>
                        <div style={{
                            width: '100%', overflowX: 'auto', height: '400px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                            scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
                        }}>
                            <table style={{ width: '100%' }} className="table table-striped table-bordered">
                                <thead className="table-dark" style={{ position: 'sticky', top: 0 }}>
                                    <tr>
                                        <th>Ngày mua</th>
                                        <th>Tên sách</th>
                                        <th>Số lượng</th>
                                        <th>Thành tiền</th>
                                        <th>Trạng thái</th>
                                        <th>Loại sách</th>
                                        <th>File sách</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        ls.map((item, index) => (
                                            <tr key={index}>
                                                <td>{item.ngaymuaview}</td>
                                                <td>{item.tensach}</td>
                                                <td>{item.dangsach ? item.soluong : null}</td>
                                                <td>{item.thanhtien}</td>
                                                <td>{item.trthaitt ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đã thanh toán</div> :
                                                    <div style={{ fontWeight: 'bold', color: 'red' }}>Chưa thanh toán</div>}</td>
                                                <td>{item.tenloaisach}</td>
                                                <td>{
                                                    item.filesach ? <a href={url + item.filesach} download>Tải file sách</a>
                                                        : null
                                                }</td>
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
export default LichSu;
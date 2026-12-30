import { useLocation, useNavigate } from "react-router-dom"

function KetQuaTraCuu() {
    const location = useLocation();
    const { kq } = location.state || [];
    const navigate = useNavigate();
    const handleChitiet = (ma) => {
        navigate('/quanlymuon/suadonmuon', { state: { ma } })
    }
    const handleSua = (ma) => {
        navigate('/quanlyhoadonbansach/suahoadonbansach', { state: { ma } });
    }
    return (
        <div>
            <h1 style={{fontWeight:'bold'}}>KẾT QUẢ TRA CỨU</h1>
            <table className="table table-bordered table-striped">
                <tbody>
                    <tr>
                        <th>Mã số</th>
                        <td>{kq.ndung.mand}</td>
                    </tr>
                    <tr>
                        <th>Họ tên</th>
                        <td>{kq.ndung.tennd}</td>
                    </tr>
                    <tr>
                        <th>Email</th>
                        <td>{kq.ndung.email}</td>
                    </tr>
                </tbody>
            </table>
            <h2 style={{fontWeight:'bold'}}>ĐƠN ĐANG MƯỢN</h2>
            <table className="table table-striped table-bordered">
                <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                    <tr>
                        <th>Mã đơn mượn</th>
                        <th>Ngày mượn</th>
                        <th>Ghi chú</th>
                        <th style={{ textAlign: 'center' }}>Thao tác</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        kq.dsm.map((item, index) => (
                            <tr key={index}>
                                <td>{item.mamuon}</td>
                                <td>{item.ngaymuon}</td>
                                <td>{item.ghichu}</td>
                                <td style={{ textAlign: 'center' }}>
                                    <button className="btn btn-primary"
                                        onClick={()=>handleChitiet(item.mamuon)}>Chi tiết</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
            <h2 style={{fontWeight:'bold'}}>ĐƠN ĐỢI THANH TOÁN</h2>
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
                            kq.dsb.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.maban}</td>
                                    <td>{item.ngayban}</td>
                                    <td>{item.thanhtien}</td>
                                    <td>{item.tenpttt}</td>
                                    <td>{item.trthaitt ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đã thanh toán</div>
                                        : <div style={{ fontWeight: 'bold', color: 'red' }}>Chưa thanh toán</div>}</td>
                                    <td>{item.ghichu}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <button className="btn btn-primary"
                                            onClick={()=>handleSua(item.maban)}>Sửa</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
        </div>
    )
}
export default KetQuaTraCuu;
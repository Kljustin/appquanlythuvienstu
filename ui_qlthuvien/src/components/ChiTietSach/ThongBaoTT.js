import { useNavigate, useSearchParams } from "react-router-dom";
import huy from '../asset/huythanhcongtt.jpg';
import thcong from '../asset/thanhcongtt.jpg';
import thbai from '../asset/thatbaitt.jpg';

function ThongBaoTT() {
    const [searchParams] = useSearchParams();
    const dm = searchParams.get('dm');
    const navigate = useNavigate();
    const handleTC = () => {
        navigate('/trangchu');
    }
    return (
        <div>
            {
                dm ? (
                    dm === '1' ?
                        <div style={{ textAlign: 'center', padding: '30px' }}>
                            <div style={{ width: '100%', textAlign: 'center', alignContent: 'center' }}>
                                <img src={thcong} alt="thành công" style={{ width: '15%' }} />
                            </div>
                            <h2 style={{ fontWeight: 'bold', margin: '30px 0px' }}>
                                Thanh toán thành công
                            </h2>
                            <h5 style={{ fontWeight: 'bold', margin: '20px 0px' }}>Nhấn để về trang chủ</h5>
                            <button className="btn btn-success form-control"
                                onClick={handleTC}>Về trang chủ</button>
                        </div>
                        :
                        (
                            dm === '2' ?
                                <div style={{ textAlign: 'center', padding: '30px' }}>
                                    <div style={{ width: '100%', textAlign: 'center', alignContent: 'center' }}>
                                        <img src={thcong} alt="thành công" style={{ width: '15%' }} />
                                    </div>
                                    <h2 style={{ fontWeight: 'bold', margin: '30px 0px' }}>
                                        Đặt thành công, vui lòng đến thư viện để thanh toán và nhận sách
                                    </h2>
                                    <h5 style={{ fontWeight: 'bold', margin: '20px 0px' }}>Nhấn để về trang chủ</h5>
                                    <button className="btn btn-success form-control"
                                        onClick={handleTC}>Về trang chủ</button>
                                </div>
                                :
                                <div style={{ textAlign: 'center', padding: '30px' }}>
                                    <div style={{ width: '100%', textAlign: 'center', alignContent: 'center' }}>
                                        <img src={huy} alt="hủy" style={{ width: '15%' }} />
                                    </div>
                                    <h2 style={{ fontWeight: 'bold', margin: '30px 0px' }}>
                                        Hủy thanh toán thành công
                                    </h2>
                                    <h5 style={{ fontWeight: 'bold', margin: '20px 0px' }}>Nhấn để về trang chủ</h5>
                                    <button className="btn btn-success form-control"
                                        onClick={handleTC}>Về trang chủ</button>
                                </div>
                        )
                ) :
                    <div style={{ textAlign: 'center', padding: '30px' }}>
                        <div style={{ width: '100%', textAlign: 'center', alignContent: 'center' }}>
                            <img src={thbai} alt="thất bại" style={{ width: '15%' }} />
                        </div>
                        <h2 style={{ fontWeight: 'bold', margin: '30px 0px'  }}>
                            Không nhận được thông báo
                        </h2>
                        <h5 style={{ fontWeight: 'bold', margin: '20px 0px' }}>Nhấn để về trang chủ</h5>
                        <button className="btn btn-success form-control"
                            onClick={handleTC}>Về trang chủ</button>
                    </div>
            }
        </div >
    )
}
export default ThongBaoTT;
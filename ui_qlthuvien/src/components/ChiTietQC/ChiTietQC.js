import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import './css/ChiTietQC.css';
import noimage from '../asset/noimage.jpg';

function ChiTietQC() {
    const location = useLocation();
    const {maqc} = location.state ?? '';
    const [sachhh, setSach] = useState([]);
    const [loading, setLoading] = useState(true);
    const [em, setEm] = useState(null);
    const url = 'https://localhost:7143';
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Quangcao/sachtheoquangcao/${maqc}`);
                setSach(response.data);
            }
            catch (err) {
                if (err.response && err.response.data) {
                    setEm(err.response.data);
                } else {
                    setEm('Có lỗi xảy ra khi kết nối server!');
                }
            }
            finally {
                setLoading(false);
            }
        }
        getData();
    }, [maqc]);
    const handleClick = (masach) => {
        navigate('/trangchu/chitietsach', { state: { masach } });
    }
    if (loading) {
        return <div>Đang tải dữ liệu...</div>;
    }
    return (
        <div style={{padding:'20px'}}>
            <h1 style={{padding:'20px 0px', fontWeight:'bold'}}>Bộ sưu tập banner</h1>
            {em && <div style={{ color: 'red' }}>Lỗi: {em}<br /><br /></div>}
            <div className="container-fluid">
                <div className="row">
                    {
                        sachhh.map((item, ind) => (
                            <div className="col-lg-3 col-md-4 col-sm-6 col-6 sp_bao" key={ind} style={{
                                padding: '20px', textAlign: 'center'
                                , cursor: 'pointer'
                            }} onClick={() => handleClick(item.masach)}>
                                <div style={{ width: '100%', height: '100%' }}>
                                    <div style={{ width: '100%', height: '250px', textAlign: 'center' }}>
                                        {item.biatrc ?
                                            <img src={url + item.biatrc} className="img-fluid" alt={item.tensach} style={{ width: 'auto', height: '100%' }} />
                                            :
                                            <img src={noimage} className="img-fluid" alt={item.tensach} style={{ width: 'auto', height: '100%' }} />}
                                    </div>
                                    <div style={{ fontSize: 'x-large' }}>
                                        <strong>{item.tensach}</strong>
                                    </div>
                                    <div style={{ color: 'red', fontWeight: 'bold', fontSize: 'large' }}>
                                        GIÁ BÁN: {item.dongia} VND
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}
export default ChiTietQC;
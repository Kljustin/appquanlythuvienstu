import { useEffect, useState } from 'react';
import noimage from '../asset/noimage.jpg';
import { useLocation, useNavigate } from 'react-router-dom';
import Api from '../Api/Api';
import { toast } from 'react-toastify';
function TimKiem() {
    const [sachhh, setSachhh] = useState([]);
    const location = useLocation();
    const ten = location.state.ten ?? '';
    const url = 'https://localhost:7143';
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                if (ten === '') setSachhh([]);
                else {
                    const response2 = await Api.get(`Trangchu/timkiem/${ten}`);
                    setSachhh(response2.data);
                }
            }
            catch(err) {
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
        getData();
    }, [ten])
    const handleClick = (masach) => {
        navigate('/trangchu/chitietsach', { state: { masach } });
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold', paddingTop: '30px', paddingBottom: '30px' }}>KẾT QUẢ TÌM KIẾM</h1>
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
export default TimKiem;
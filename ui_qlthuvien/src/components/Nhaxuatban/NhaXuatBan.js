import { useEffect, useState } from "react";
import Api from "../Api/Api";
import './css/NhaXuatBan.css';
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import noimage from '../asset/noimage.jpg';

function NhaXuatBan() {
    const [nxb, setNxb] = useState([]);
    const [loading, setLoading] = useState(true);
    const [em, setEm] = useState(null);
    const [sachhh, setSach] = useState([]);
    const navigate = useNavigate();
    const url = 'https://localhost:7143';
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Nhaxuatban');
                const converted1 = response.data.map(item => ({
                    value: item.manxb,
                    label: item.tennxb
                }));
                setNxb(converted1);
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
    }, []);
    const handleClick = (masach) => {
        navigate('/trangchu/chitietsach', { state: { masach } });
    }
    const handleNxb = async (e) => {
        try {
            const response = await Api.get(`Nhaxuatban/sachtheonhaxuatban/${e?.value}`);
            setSach(response.data);
        }
        catch (err) {
            if (err.response && err.response.data) {
                setEm(err.response.data);
            } else {
                setEm('Có lỗi xảy ra khi kết nối server!');
            }
        }
    }
    const customStyles = {
        menuList: (provided) => ({
            ...provided,
            maxHeight: '150px',
            overflowY: 'auto',
        }),
        control: (provided) => ({
            ...provided,
            border: '1px solid black',
        }),
    };
    if (loading) {
        return <div>Đang tải dữ liệu...</div>;
    }
    if (loading) {
        return <div>Đang tải dữ liệu...</div>;
    }
    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ paddingBottom: '20px', fontWeight: 'bold' }}>NHÀ XUẤT BẢN</h1>
            {em && <div style={{ color: 'red' }}>Lỗi: {em}<br /><br /></div>}
            <Select
                options={nxb}
                placeholder={loading ? 'Đang tải...' : 'Chọn nhà xuất bản'}
                styles={customStyles}
                isSearchable={true}
                isDisabled={loading}
                onChange={handleNxb}
            />
            <div className="container-fluid" style={{ marginTop: '20px' }}>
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
export default NhaXuatBan;
import { useEffect, useState } from "react";
import Api from "../Api/Api";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './css/TrangChu.css';
import noimage from '../asset/noimage.jpg';
import { useNavigate } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function TrangChu() {
    const [quangcao, setQuangcao] = useState([]);
    const [sachhh, setSachhh] = useState([]);
    const [loading, setLoading] = useState(true);
    const url = 'https://localhost:7143';
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Quangcao');
                const response2 = await Api.get('Sach/sachhienhanh');
                setQuangcao(response.data);
                setSachhh(response2.data);
                setLoading(false);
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
                setLoading(false);
            }
        }
        getData();
    }, [])
    const handleClick = (masach) => {
        navigate('/trangchu/chitietsach', { state: { masach } });
    }
    const handleBanner = (maqc) => {
        navigate('/trangchu/chitietqc', { state: { maqc } })
    }
    const settings = {
        dots: true,             // hiển thị dấu chấm chuyển slide
        infinite: true,         // lặp vô hạn
        speed: 500,             // tốc độ chuyển slide
        slidesToShow: 1,        // số lượng hiển thị mỗi lần
        slidesToScroll: 1,      // số lượng cuộn
        autoplay: true,         // tự chạy
        autoplaySpeed: 3000,    // thời gian chờ giữa các slide (ms)
    };
    if (loading) {
        return <ThanhLoading />
    }
    return (
        <div>
            <div className="cho_banner">
                <div style={{ width: "100%", overflow: "hidden" }}>
                    <Slider {...settings}>
                        {quangcao.map((img, index) => (
                            <div key={index}>
                                <img
                                    src={url + img.hinhanh}
                                    alt={`banner-${index}`}
                                    style={{ width: "100%", cursor: 'pointer' }}
                                    className="banner_hinh"
                                    onClick={() => handleBanner(img.maqc)}
                                />
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
            <h1 style={{ fontWeight: 'bold', paddingTop: '30px', paddingBottom: '30px' }}>SÁCH HIỆN HÀNH</h1>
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
export default TrangChu;
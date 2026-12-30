import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function QuanLyQuangCao() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const url = 'https://localhost:7143';
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Quangcao');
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
    const handleSua = (ma) => {
        navigate('/quanlyquangcao/chitietquangcao', { state: { ma } })
    }

    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>QUẢN LÝ BANNER QUẢNG CÁO</h1>
            <div>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th>Mã quảng cáo</th>
                            <th>Tên quảng cáo</th>
                            <th>Hình ảnh</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.maqc}</td>
                                    <td>{item.tenqc}</td>
                                    <td>
                                        <img src={url + item.hinhanh} alt={item.tenqc} style={{ width: '100px' }} />
                                    </td>
                                    <td style={{ textAlign: 'center' }}>
                                        <button className="btn btn-primary"
                                            onClick={() => handleSua(item.maqc)}>Chi tiết</button>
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
export default QuanLyQuangCao;
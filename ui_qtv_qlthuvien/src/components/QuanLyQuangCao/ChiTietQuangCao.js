import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import Select from "react-select";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function ChiTietQuangCao() {
    const location = useLocation();
    const { ma } = location.state || '';
    const [loading, setLoading] = useState(true);
    const [ct, setCT] = useState([]);
    const [datasach, setDatasach] = useState([]);
    const [sach, setSach] = useState([]);
    const [masach, setMasach] = useState('');
    const [item, setItem] = useState([]);
    const url = 'https://localhost:7143';
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Quangcao/${ma}`);
                const responsect = await Api.get(`Quangcao/chitietsach/${ma}`);
                const resSach = await Api.get('Sach');
                const data = response.data;
                const data2 = responsect.data;
                setDatasach(resSach.data);
                const converted1 = datasach.map(item => ({
                    value: item.masach,
                    label: item.tensach + ' - ' + item.masach
                }));
                setCT(data2);
                setSach(converted1);
                setItem(data);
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
    }, [ma, datasach]);
    const handleThem = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn thêm sách vào quảng cáo này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thêm',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post(`Quangcao/themsach?maqc=${ma}&masach=${masach?.value}`);
                setMasach(null);
                toast.success("Thêm sách thành công!", {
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
            toast.info('Bạn đã hủy xác nhận!', {
                autoClose: 5000
            });
        }
    }
    const handleChon = (e) => {
        setMasach(e);
    }
    const handleXoaCT = async (masach) => {
        const result = await Swal.fire({
            title: 'Xác nhận xóa',
            text: "Bạn có chắc chắn muốn xóa sách khỏi quảng cáo này?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: 'red',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.delete(`Quangcao/xoasach/${ma}/${masach}`, {
                    headers: { 'Content-Type': 'application/json' }
                });
                toast.success("Xóa sách thành công!", {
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
            toast.error("Bạn đã hủy xác nhận!", {
                autoClose: 5000 // 5 giây
            });
        }
    }
    const handleSuaTen = (ma) => {
        navigate('/quanlyquangcao/chitietquangcao/suatenqc', { state: { ma } })
    }
    const handleSuaHinh = (ma) => {
        navigate('/quanlyquangcao/chitietquangcao/suahinhqc', { state: { ma } })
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
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>CHI TIẾT QUẢNG CÁO</h1>
            <div>
                <table className="table table-bordered">
                    <tbody>
                        <tr>
                            <th style={{ width: '20%' }}>Tên quảng cáo:</th>
                            <td>{item.tenqc}</td>
                            <td style={{ textAlign: 'right' }}>
                                <button className="btn btn-primary" onClick={() => handleSuaTen(ma)}>Sửa tên</button>
                            </td>
                        </tr>
                        <tr>
                            <th style={{ width: '20%' }}>Hình banner:</th>
                            <td><img src={url + item.hinhanh} alt={item.tenqc} style={{ width: '500px' }} /></td>
                            <td style={{ textAlign: 'right' }}>
                                <button className="btn btn-primary" onClick={() => handleSuaHinh(ma)}>Sửa hình ảnh</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div><br />
            <div>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th>Mã sách</th>
                            <th>Tên sách</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ct.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.masach}</td>
                                    <td>{item.tensach}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <button className="btn btn-danger"
                                            onClick={() => handleXoaCT(item.masach)}>Xóa</button><br />
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
            <form onSubmit={handleThem}>
                <label><strong>Chọn sách cần thêm <span style={{ color: 'red' }}>*</span></strong></label>
                <Select
                    options={sach}
                    placeholder={loading ? 'Đang tải...' : 'Chọn sách'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    value={masach}
                    onChange={handleChon}
                /><br />

                <button className="btn btn-success form-control">Thêm sách vào bộ sưu tập</button>
                <br />
            </form><br />
        </div>
    )
}
export default ChiTietQuangCao;
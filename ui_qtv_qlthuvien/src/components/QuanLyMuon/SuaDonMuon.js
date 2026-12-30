import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import Select from "react-select";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function SuaDonMuon() {
    const location = useLocation();
    const { ma } = location.state || '';
    const [loading, setLoading] = useState(true);
    const [ct, setCT] = useState([]);
    const [datasach, setDatasach] = useState([]);
    const [sach, setSach] = useState([]);
    const [masach, setMasach] = useState('');
    const [soluong, setSoluong] = useState(0);
    const [ghichu, setGhichu] = useState('');
    const [item, setItem] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Muonsach/${ma}`);
                const responsect = await Api.get(`Muonsach/chitiet/${ma}`);
                const resSach = await Api.get('Sach/sachcuon');
                const data = response.data;
                const data2 = responsect.data;
                setDatasach(resSach.data);
                const converted1 = datasach.map(item => ({
                    value: item.masach,
                    label: item.tensach + ' - ' + item.masach + ' - Số lượng: ' + item.soluong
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
        const intervalId = setInterval(() => {
            getData();
        }, 2500);

        // Dọn dẹp khi component unmount
        return () => clearInterval(intervalId);
    }, [ma, datasach]);
    const handleThem = async (e) => {
        e.preventDefault();
        try {
            await Api.post(`Muonsach/themchitiet`, {
                mamuon: ma,
                masach: masach?.value,
                soluong: soluong,
            }, {
                headers: {
                    Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                }
            });
            setMasach(null);
            setSoluong(0);
            toast.success("Thêm thành công!", {
                autoClose: 5000
            });
        }
        catch (err) {
            if (err.response && err.response.status === 401) {
                const resultDN = await Swal.fire({
                    title: 'Thông báo',
                    text: "Bạn cần đăng nhập lại để thực hiện thao tác!",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: 'blue',
                    cancelButtonColor: 'grey',
                    confirmButtonText: 'Đăng nhập',
                    cancelButtonText: 'Đăng xuất'
                })
                if (resultDN.isConfirmed) {
                    dangxuat();
                }
                else {
                    dangxuat();
                }
            }
            else if (err.response && err.response.data) {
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
    const handleChon = (e) => {
        setMasach(e);
    }
    const handleSoluong = (e) => {
        e.preventDefault();
        e.target.value < 0 ? setSoluong(0) : setSoluong(e.target.value);
    }
    const handleXoaCT = async (masach) => {
        try {
            await Api.delete(`Muonsach/xoachitiet/${ma}/${masach}`, {
                headers: {
                    Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                }
            });
            toast.success("Xóa thành công!", {
                autoClose: 5000
            });
        }
        catch (err) {
            if (err.response && err.response.status === 401) {
                const resultDN = await Swal.fire({
                    title: 'Thông báo',
                    text: "Bạn cần đăng nhập lại để thực hiện thao tác!",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: 'blue',
                    cancelButtonColor: 'grey',
                    confirmButtonText: 'Đăng nhập',
                    cancelButtonText: 'Đăng xuất'
                })
                if (resultDN.isConfirmed) {
                    dangxuat();
                }
                else {
                    dangxuat();
                }
            }
            else if (err.response && err.response.data) {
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
    const handleGC = (e) => {
        setGhichu(e.target.value);
    }
    const handleSua = async (e) => {
        e.preventDefault();
        try {
            await Api.put(`Muonsach/${ma}?ghichu=${ghichu}`, {}, {
                headers: {
                    Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                }
            });
            setGhichu('');
            toast.success("Sửa ghi chú thành công!", {
                autoClose: 5000
            });
        }
        catch (err) {
            if (err.response && err.response.status === 401) {
                const resultDN = await Swal.fire({
                    title: 'Thông báo',
                    text: "Bạn cần đăng nhập lại để thực hiện thao tác!",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: 'blue',
                    cancelButtonColor: 'grey',
                    confirmButtonText: 'Đăng nhập',
                    cancelButtonText: 'Đăng xuất'
                })
                if (resultDN.isConfirmed) {
                    dangxuat();
                }
                else {
                    dangxuat();
                }
            }
            else if (err.response && err.response.data) {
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
    const handleGiahan = async (masach) => {
        const result = await Swal.fire({
            title: 'Xác nhận gia hạn',
            text: "Bạn có chắc chắn muốn gia hạn thêm thời gian?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Gia hạn',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.get(`Muonsach/giahan/${ma}/${masach}`, {
                    headers: { 'Content-Type': 'application/json' }
                });
                toast.success("Gia hạn thành công!", {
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
    const handleXNTra = async (masach) => {
        const result = await Swal.fire({
            title: 'Xác nhận trả sách',
            text: "Bạn có chắc chắn muốn xác nhận trả?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Trả',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.get(`Muonsach/xacnhantra/${ma}/${masach}`, {
                    headers: { 'Content-Type': 'application/json' }
                });
                toast.success("Xác nhận trả thành công!", {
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
    const handleThemtt = (ma) => {
        navigate('/quanlytra/chitietdontra', { state: { ma } })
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
            <h1 style={{ fontWeight: 'bold' }}>CHI TIẾT ĐƠN MƯỢN {ma}</h1>
            <div>
                <strong>Ngày mượn:</strong> {item.ngaymuon}<br />
                <strong>Mã số người mượn:</strong> {item.mand}<br />
                <strong>Tên người mượn:</strong> {item.tennd}<br />
                <strong>Ghi chú:</strong> {item.ghichu}
            </div><br />
            <div>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th>Mã sách</th>
                            <th>Tên sách</th>
                            <th>Số lượng</th>
                            <th>Ngày trả</th>
                            <th>Trạng thái</th>
                            <th>Trạng thái trả</th>
                            <th style={{ textAlign: 'center', width: '15%' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ct.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.masach}</td>
                                    <td>{item.tensach}</td>
                                    <td>{item.soluong}</td>
                                    <td>{item.ngaytra}</td>
                                    <td>{item.trangthai ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đã trả</div> :
                                        <div style={{ fontWeight: 'bold', color: 'red' }}>Đang mượn</div>}</td>
                                    <td>{item.trangthaitra ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đúng hạn</div> :
                                        <div style={{ fontWeight: 'bold', color: 'red' }}>Quá hạn</div>}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        {
                                            item.solangiahan > 0 ? null :
                                                <button className="btn btn-danger form-control"
                                                    onClick={() => handleXoaCT(item.masach)}>Xóa</button>
                                        }
                                        {
                                            item.trangthai ?
                                                <button className="btn form-control" disabled style={{ backgroundColor: 'lightgray' }}>Đã trả</button>
                                                :
                                                <div>
                                                    {
                                                        item.solangiahan === 2 ? null : <button className="btn btn-primary form-control"
                                                            onClick={() => handleGiahan(item.masach)}>Gia hạn</button>
                                                    }
                                                    <button className="btn btn-success form-control"
                                                        onClick={() => handleXNTra(item.masach)}>Xác nhận trả</button>
                                                </div>
                                        }
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
            <button className="btn btn-danger form-control" onClick={() => handleThemtt(ma)}>Thêm tình trạng sách khi trả</button><br /><br />
            <form onSubmit={handleThem}>
                <label><strong>Chọn sách cần mượn <span style={{ color: 'red' }}>*</span></strong></label>
                <Select
                    options={sach}
                    placeholder={loading ? 'Đang tải...' : 'Chọn sách'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    value={masach}
                    onChange={handleChon}
                /><br />

                <label><strong>Số lượng</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="number" style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Số lượng không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    min="0"
                    value={soluong}
                    className="form-control"
                    onChange={handleSoluong} /><br />

                <button className="btn btn-success form-control">Thêm chi tiết mượn</button>
                <br />
            </form><br />
            <form onSubmit={handleSua}>
                <label><strong>Ghi chú thêm</strong></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập ghi chú"
                    value={ghichu}
                    className="form-control"
                    onChange={handleGC} /><br />
                <button className="btn btn-success form-control">Xác nhận sửa ghi chú</button>
            </form>
        </div>
    )
}
export default SuaDonMuon;
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Api from "../Api/Api";
import Select from "react-select";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";
import Swal from "sweetalert2";

function SuaHoaDonNhapSach() {
    const location = useLocation();
    const { ma } = location.state || '';
    const [loading, setLoading] = useState(true);
    const [ct, setCT] = useState([]);
    const [datasach, setDatasach] = useState([]);
    const [sach, setSach] = useState([]);
    const [masach, setMasach] = useState('');
    const [soluong, setSoluong] = useState(0);
    const [tongtien, setTongtien] = useState(0);
    const [ghichu, setGhichu] = useState('');
    const [item, setItem] = useState([]);
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Nhapsach/xemchitiet/${ma}`);
                const responsect = await Api.get(`Nhapsach/chitiet/${ma}`);
                const resSach = await Api.get('Sach/sachcuon');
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
        try {
            await Api.post(`Nhapsach/themchitiet`, {
                manhap: ma,
                masach: masach?.value,
                soluong: soluong,
                tongtien: tongtien
            }, {
                headers: {
                    Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                }
            });
            setMasach(null);
            setSoluong(0);
            setTongtien(0);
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
    const handleTongtien = (e) => {
        e.preventDefault();
        e.target.value < 0 ? setTongtien(0) : setTongtien(e.target.value);
    }
    const handleXoaCT = async (masach) => {
        try {
            await Api.delete(`Nhapsach/xoachitiet/${ma}/${masach}`, {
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
            await Api.put(`Nhapsach/${ma}?ghichu=${ghichu}`,{}, {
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
            <h1 style={{ fontWeight: 'bold' }}>SỬA HÓA ĐƠN NHẬP SÁCH {ma}</h1>
            <div>
                <strong>Nhà cung cấp:</strong> {item.tenncc}<br />
                <strong>Ghi chú:</strong> {item.ghichu}
            </div><br />
            <div>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th>Mã sách</th>
                            <th>Tên sách</th>
                            <th>Số lượng</th>
                            <th>Tổng tiền</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ct.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.masach}</td>
                                    <td>{item.tensach}</td>
                                    <td>{item.soluong}</td>
                                    <td>{item.tongtien}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <button className="btn btn-danger"
                                            onClick={() => handleXoaCT(item.masach)}>Xóa</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
            <form onSubmit={handleThem}>
                <label><strong>Chọn sách cần nhập <span style={{ color: 'red' }}>*</span></strong></label>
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

                <label><strong>Tổng tiền</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="number" style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Tổng tiền không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    min="0"
                    value={tongtien}
                    className="form-control"
                    onChange={handleTongtien} /><br />

                <button className="btn btn-success form-control">Thêm chi tiết nhập</button>
                <br />
            </form>
            <br />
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
export default SuaHoaDonNhapSach;
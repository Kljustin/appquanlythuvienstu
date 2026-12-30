import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function ThemHoaDonNhapSach() {
    const [ncc, setNcc] = useState([]);
    const [mancc, setMancc] = useState('');
    const [data1, setData1] = useState([]);
    const [ghichu, setGhichu] = useState('');
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Nhacungcap');
                setData1(response.data);
                const converted1 = data1.map(item => ({
                    value: item.mancc,
                    label: item.tenncc
                }));
                setNcc(converted1);
            }
            catch {
                toast.error('Lỗi hệ thống!', {
                    autoClose: 5000
                });
            }
            finally {
                setLoading(false);
            }
        }
        getData();
    })
    const handleNcc = (e) => {
        setMancc(e?.value);
    }
    const handleGC = (e) => {
        e.preventDefault();
        setGhichu(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (mancc === '') {
            toast.error('Lỗi chưa chọn nhà cung cấp!', {
                autoClose: 5000
            });
            return;
        }
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn thêm đơn nhập này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thêm',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post('Nhapsach', {
                    ghichu: ghichu,
                    mancc: mancc
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlyhoadonnhapsach');
                toast.success("Thêm đơn nhập thành công!", {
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
        else {
            toast.info('Bạn đã hủy xác nhận!', {
                autoClose: 5000
            });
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
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>THÊM ĐƠN NHẬP</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Nhà cung cấp</strong> <span style={{ color: 'red' }}>*</span></label>
                <Select
                    options={ncc}
                    placeholder={loading ? 'Đang tải...' : 'Chọn nhà cung cấp'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    onChange={handleNcc}
                />
                <br />
                <label><strong>Ghi chú</strong></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập ghi chú thêm"
                    className="form-control" onChange={handleGC} /><br />
                <button className="btn btn-success form-control">Xác nhận thêm</button>
            </form>
        </div>
    )
}
export default ThemHoaDonNhapSach;
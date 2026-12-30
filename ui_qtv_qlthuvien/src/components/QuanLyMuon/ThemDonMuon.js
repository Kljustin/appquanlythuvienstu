import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function ThemDonMuon() {
    const [nd, setND] = useState([]);
    const [mand, setMand] = useState('');
    const [data1, setData1] = useState([]);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Nguoidung');
                setData1(response.data);
                const converted1 = data1.map(item => ({
                    value: item.mand,
                    label: item.mand + ' - ' + item.tennd + ' - ' + item.tenloai
                }));
                setND(converted1);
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
    }, [data1])
    const handleND = (e) => {
        setMand(e?.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (mand === '') {
            toast.error('Lỗi chưa chọn người dùng!', {
                autoClose: 5000
            });
            return;
        }
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn thêm đơn mượn này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thêm',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post(`Muonsach?mand=${mand}`, {}, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlymuon');
                toast.success("Thêm đơn mượn thành công!", {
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
            <h1 style={{ fontWeight: 'bold' }}>THÊM ĐƠN MƯỢN</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Người dùng</strong> <span style={{ color: 'red' }}>*</span></label>
                <Select
                    options={nd}
                    placeholder={loading ? 'Đang tải...' : 'Chọn người mượn'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    onChange={handleND}
                />
                <br />
                <button className="btn btn-success form-control">Xác nhận thêm</button>
            </form>
        </div>
    )
}
export default ThemDonMuon;
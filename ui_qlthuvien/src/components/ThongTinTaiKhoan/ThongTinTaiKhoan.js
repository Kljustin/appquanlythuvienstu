import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import ThanhLoading from "../ThanhLoading/ThanhLoading";

function ThongTinTaiKhoan() {
    const navigate = useNavigate();
    const [nd, setNd] = useState([]);
    const [mk, setMk] = useState('');
    const [mkm, setMkm] = useState('');
    const [nlmkm, setNlmkm] = useState('');
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Nguoidung/thongtin/${sessionStorage.getItem('ma')}`, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                setNd(response.data);
                setLoading(false);
            }
            catch (err) {
                if (err.response && err.response.status === 401) {
                    sessionStorage.clear();
                    window.location.href = '/dangnhap';
                }
                else
                    setNd([]);
            }
        }
        getData();
    }, []);
    const handleMk = (e) => {
        setMk(e.target.value);
    }
    const handleMkm = (e) => {
        setMkm(e.target.value);
    }
    const handleNlmkm = (e) => {
        setNlmkm(e.target.value);
    }
    const handleDX = async () => {
        const result = await Swal.fire({
            title: 'Đăng xuất',
            text: "Bạn có chắc chắn muốn đăng xuất?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'red',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Đăng xuất',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            sessionStorage.clear();
            navigate('/trangchu');
            toast.success("Đăng xuất thành công!", {
                autoClose: 5000
            });
        }
        else {
            toast.info('Bạn đã hủy xác nhận!', {
                autoClose: 5000
            });
        }
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (mkm !== nlmkm) {
            toast.error('Mật khẩu và nhập lại mật khẩu không trùng khớp!', {
                autoClose: 5000
            });
            return;
        }
        setLoading(true);
        const result = await Swal.fire({
            title: 'Xác nhận đổi mật khẩu',
            text: "Bạn có chắc chắn muốn đổi mật khẩu?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Đổi mật khẩu',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post('Nguoidung/doimatkhau', {
                    mand: sessionStorage.getItem('ma'),
                    matkhau: mk,
                    matkhaumoi: mkm
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                setMk('');
                setMkm('');
                setNlmkm('');
                toast.success("Đổi mật khẩu thành công!", {
                    autoClose: 5000
                });
                setLoading(false);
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
                        sessionStorage.clear();
                        window.location.href = '/dangnhap';
                    }
                    else {
                        sessionStorage.clear();
                        window.location.href = '/dangnhap';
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
                setLoading(false);
            }
        }
        else {
            toast.info('Bạn đã hủy xác nhận!', {
                autoClose: 5000
            });
            setLoading(false);
        }
    }
    if(loading){
        return <ThanhLoading/>
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold', padding: '20px 0px' }}>THÔNG TIN NGƯỜI DÙNG</h1>
            <table className="table table-bordered">
                <tbody>
                    <tr>
                        <th style={{ width: '40%' }}>Mã người dùng: </th>
                        <td>{nd.mand}</td>
                    </tr>
                    <tr>
                        <th>Tên người dùng: </th>
                        <td>{nd.tennd}</td>
                    </tr>
                </tbody>
            </table>

            <button className="btn btn-danger form-control" style={{ margin: '20px 0px' }} onClick={handleDX}>Đăng xuất</button>

            <h4 style={{ fontWeight: 'bold', marginTop: '10px' }}>Thay đổi mật khẩu</h4>
            <form className="form-control" style={{ width: '100%', height: '100%', border: '1px solid black' }}
                onSubmit={handleSubmit}>
                <div>
                    <label><strong>Mật khẩu cũ</strong></label>
                    <input type="password" className="form-control"
                        style={{ border: '1px solid black' }}
                        placeholder="Nhập mật khẩu cũ"
                        required
                        onInvalid={e => e.target.setCustomValidity('Mật khẩu cũ không được để trống!')}
                        onInput={e => e.target.setCustomValidity('')}
                        value={mk}
                        onChange={handleMk} /><br />
                    <label><strong>Mật khẩu mới</strong></label>
                    <input type="password" className="form-control"
                        style={{ border: '1px solid black' }}
                        required
                        minLength={8}
                        maxLength={20}
                        placeholder="Nhập mật khẩu mới"
                        onInvalid={(e) => {
                            const value = e.target.value;
                            if (e.target.validity.valueMissing) {
                                e.target.setCustomValidity("Mật khẩu không được để trống");
                            } else if (/\s/.test(value)) {
                                e.target.setCustomValidity("Mật khẩu không được chứa khoảng trắng");
                            } else if (e.target.validity.tooShort || e.target.validity.tooLong) {
                                e.target.setCustomValidity("Mật khẩu phải từ 8 đến 20 ký tự");
                            } else {
                                e.target.setCustomValidity("");
                            }
                        }}
                        onInput={e => e.target.setCustomValidity('')}
                        value={mkm}
                        onChange={handleMkm} /><br />
                    <label><strong>Nhập lại mật khẩu mới</strong></label>
                    <input type="password" className="form-control"
                        placeholder="Nhập lại mật khẩu mới"
                        style={{ border: '1px solid black' }}
                        required
                        onInvalid={e => e.target.setCustomValidity('Mật khẩu mới không được để trống!')}
                        onInput={e => e.target.setCustomValidity('')}
                        onChange={handleNlmkm}
                        value={nlmkm} /><br />
                    <button className="btn btn-success form-control">Thay đổi</button>
                </div>
            </form>
        </div>
    )
}
export default ThongTinTaiKhoan;
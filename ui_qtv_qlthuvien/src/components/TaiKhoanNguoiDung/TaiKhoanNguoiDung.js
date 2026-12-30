import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function TaiKhoanNguoiDung() {
    const [ds, setDs] = useState([]);
    const [lnd, setLnd] = useState([]);
    const [loading, setLoading] = useState(true);
    const [mand, setMand] = useState('');
    const [tennd, setTennd] = useState('');
    const [email, setEmail] = useState('');
    const [maloai, setMaloai] = useState('lnd1');
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Nguoidung');
                const responseLoai = await Api.get('Nguoidung/loainguoidung')
                setDs(response.data);
                setLnd(responseLoai.data);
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
        const intervalId = setInterval(() => {
            getData();
        }, 2500);

        // Dọn dẹp khi component unmount
        return () => clearInterval(intervalId);
    }, []);

    const handleMa = (e) => {
        setMand(e.target.value);
    }
    const handleTen = (e) => {
        setTennd(e.target.value);
    }
    const handleEml = (e) => {
        setEmail(e.target.value);
    }
    const handleMaloai = (e) => {
        setMaloai(e.target.value);
    }
    const validateEmail = (email) => {
        const re = /^DH\d{8}@student\.stu\.edu\.vn$/;
        const re2 = /^[a-zA-Z]+\.[a-zA-Z]+@stu\.edu\.vn$/;
        if (maloai === 'lnd1')
            return re.test(email);
        else
            return re2.test(email);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateEmail(email)) {
            toast.error('Email không hợp lệ!', {
                autoClose: 5000
            });
            return;
        }
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn thêm người dùng này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thêm',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post('Nguoidung/dangky', {
                    mand: mand,
                    tennd: tennd,
                    email: email,
                    matkhau: mand,
                    maloai: maloai
                });
                setMand('');
                setTennd('');
                setMaloai('lnd1');
                setEmail('');
                toast.success("Thêm tài khoản thành công!", {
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

    const handleReset = async (mand) => {
        const result = await Swal.fire({
            title: 'Xác nhận đặt lại mật khẩu',
            text: "Bạn có chắc chắn muốn đặt lại mật khẩu của tài khoản này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'red',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Đặt lại',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.get(`Nguoidung/resetmatkhau/${mand}`, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                toast.success("Đặt lại mật khẩu thành công!", {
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

    const handleHV = async (mand) => {
        const result = await Swal.fire({
            title: 'Xác nhận đăng ký hội viên',
            text: "Bạn có chắc chắn muốn đăng ký hội viên người dùng này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'blue',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Đăng ký',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.get(`Nguoidung/dangkyhv/${mand}`, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                toast.success("Thêm hội viên thành công!", {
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

    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>TÀI KHOẢN NGƯỜI DÙNG</h1>
            <div>
                <form onSubmit={handleSubmit}>
                    <table style={{ width: '100%' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '6px' }}>
                                    <label>Mã số</label>
                                    <input type="text" className="form-control"
                                        style={{ border: '1px solid black' }}
                                        placeholder="Nhập mã số người dùng (mã số)"
                                        required
                                        onInvalid={e => e.target.setCustomValidity('Mã số không được để trống!')}
                                        onInput={e => e.target.setCustomValidity('')}
                                        value={mand}
                                        onChange={handleMa} />
                                </td>
                                <td style={{ padding: '6px' }}>
                                    <label>Họ và tên</label>
                                    <input type="text" className="form-control"
                                        style={{ border: '1px solid black' }}
                                        placeholder="Nhập tên người dùng"
                                        required
                                        onInvalid={e => e.target.setCustomValidity('Tên người dùng không được để trống!')}
                                        onInput={e => e.target.setCustomValidity('')}
                                        value={tennd}
                                        onChange={handleTen} />
                                </td>
                                <td style={{ padding: '6px' }}>
                                    <label>Email</label>
                                    <input type="text" className="form-control"
                                        style={{ border: '1px solid black' }}
                                        placeholder="Nhập email"
                                        required
                                        onInvalid={e => e.target.setCustomValidity('Email không được để trống!')}
                                        onInput={e => e.target.setCustomValidity('')}
                                        value={email}
                                        onChange={handleEml} />
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={2} style={{ padding: '6px' }}>
                                    <label>Loại người dùng</label>
                                    <select className="form-control" onChange={handleMaloai}
                                        style={{ border: '1px solid black' }}>
                                        {
                                            lnd.map((item, index) => (
                                                <option key={index} value={item.maloai}>{item.tenloai}</option>
                                            ))
                                        }
                                    </select>
                                </td>
                                <td style={{ padding: '6px' }}>
                                    <label>Thao tác</label>
                                    <button className="btn btn-success form-control">Thêm người dùng</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </form>
            </div><br />
            <button className="btn btn-secondary form-control"
                style={{ margin: '0px 0px 20px 0px' }}
                onClick={() => { navigate('/taikhoannguoidung/dangkyqr') }}>Thêm tài khoản bằng quét thẻ sinh viên</button>
            <div style={{
                height: '400px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-striped table-bordered"
                    style={{ width: '100%' }}>
                    <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã số</th>
                            <th>Tên người dùng</th>
                            <th>Email</th>
                            <th>Hội viên</th>
                            <th>Ngày ĐKHV</th>
                            <th>Ngày HHHV</th>
                            <th>Thể loại</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.mand}</td>
                                    <td>{item.tennd}</td>
                                    <td>{item.email}</td>
                                    <td>{item.hoivien ? <div style={{ color: 'green', fontWeight: 'bold' }}>HV</div>
                                        : <div style={{ color: 'red', fontWeight: 'bold' }}>Chưa HV</div>}</td>
                                    <td>{item.ngaydkhvview}</td>
                                    <td>{item.ngayhhhvview}</td>
                                    <td>{item.tenloai}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <button className="btn btn-danger form-control"
                                            onClick={() => handleReset(item.mand)}>Reset mật khẩu</button><br />
                                        {
                                            item.hoivien ?
                                                <button className="btn form-control" style={{ backgroundColor: 'grey' }}
                                                    disabled>Là hội viên</button>
                                                :
                                                <button className="btn btn-primary form-control"
                                                    onClick={() => handleHV(item.mand)}>Hội viên</button>
                                        }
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
export default TaiKhoanNguoiDung;
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function FormDKQR() {
    const location = useLocation();
    const { maqr } = location.state || '';
    const [cothedk, setCothedk] = useState(true);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const tachMa = (ma) => {
        const parts = ma.split("_");
        if (parts.length !== 3) return null;
        return {
            ma: parts[0],
            ten: parts[1]
        };
    }
    const mand = tachMa(maqr).ma;
    const [tennd, setTennd] = useState(tachMa(maqr).ten);
    const email = tachMa(maqr).ma + '@student.stu.edu.vn';
    const maloai = 'lnd1';
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Nguoidung/tontai/${tachMa(maqr).ma}`);
                if (response.data.cothetao) {
                    setCothedk(true);
                }
                else {
                    setCothedk(false);
                }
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
    }, [maqr]);
    const handleTen = (e) => {
        setTennd(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn đăng ký tài khoản này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Đăng ký',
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
                navigate('/taikhoannguoidung');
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
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>
                ĐĂNG KÝ TÀI KHOẢN NGƯỜI DÙNG QUA QR
            </h1>
            {
                cothedk ?
                    <form onSubmit={handleSubmit}>
                        <label>Mã người dùng</label>
                        <input type="text" className="form-control" value={mand} readOnly /><br />
                        <label>Tên người dùng</label>
                        <input type="text" className="form-control" value={tennd} onChange={handleTen} /><br />
                        <label>Email</label>
                        <input type="text" className="form-control" value={email} readOnly /><br />
                        <label>Mật khẩu</label>
                        <input type="password" className="form-control" value={mand} readOnly /><br />
                        <label>Loại người dùng</label>
                        <input type="text" className="form-control" value="Sinh viên" readOnly /><br />
                        <button className="btn btn-primary form-control">Đăng ký</button>
                    </form>
                    :
                    <div className="alert alert-danger">
                        <div>Tài khoản đã tồn tại!</div>
                        <button className="btn btn-primary form-control"
                            onClick={() => { navigate('/taikhoannguoidung') }}>Quay lại</button>
                    </div>
            }
        </div>
    )
}
export default FormDKQR;
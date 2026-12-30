import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Api from "../Api/Api";
import { toast } from "react-toastify";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";
import Swal from "sweetalert2";

function TraLoiCauHoi() {
    const [ht, setHt] = useState([]);
    const location = useLocation();
    const { maht } = location.state ?? '';
    const [loading, setLoading] = useState(true);
    const [traloi, setTraloi] = useState('');
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Hotro/${maht}`);
                setHt(response.data);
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
    }, [maht]);
    const handleTraloi = (e) => {
        setTraloi(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await Api.post('Hotro/traloi', {
                maht: maht,
                traloi: traloi,
                ghichu: "",
                tinhtrang: true
            }, {
                headers: {
                    Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                }
            });
            setTraloi('');
            toast.success("Thêm câu trả lời thành công!", {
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
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>CHI TIẾT HỖ TRỢ</h1>
            <table className="table table-striped">
                <tbody>
                    <tr>
                        <th style={{ width: '20%' }}>Mã hỗ trợ</th>
                        <td>{ht.maht}</td>
                    </tr>
                    <tr>
                        <th>Mã người dùng</th>
                        <td>{ht.mand}</td>
                    </tr>
                    <tr>
                        <th>Tiêu đề</th>
                        <td>{ht.tieude}</td>
                    </tr>
                    <tr>
                        <th>Nội dung</th>
                        <td>{ht.noidung}</td>
                    </tr>
                    <tr>
                        <th>Câu trả lời</th>
                        <td>{ht.traloi}</td>
                    </tr>
                    <tr>
                        <th>Trạng thái</th>
                        <td>{ht.tinhtrang ? <div style={{ color: 'green', fontWeight: 'bold' }}>Đã duyệt</div>
                            : <div style={{ color: 'green', fontWeight: 'bold' }}>Chưa duyệt</div>}</td>
                    </tr>
                    <tr>
                        <th>Ghi chú</th>
                        <td>{ht.ghichu}</td>
                    </tr>
                </tbody>
            </table>
            <br />
            <div>
                <form onSubmit={handleSubmit}>
                    <label><strong>Câu trả lời</strong></label>
                    <textarea className="form-control"
                        style={{ border: '1px solid black', height: '100px' }}
                        placeholder="Nhập câu trả lời"
                        value={traloi}
                        required
                        onInvalid={e => e.target.setCustomValidity('Câu trả lời không được để trống!')}
                        onInput={e => e.target.setCustomValidity('')}
                        onChange={handleTraloi} /><br />
                    <button className="btn btn-success form-control">Gửi</button>
                </form>
            </div>
        </div>
    )
}
export default TraLoiCauHoi;
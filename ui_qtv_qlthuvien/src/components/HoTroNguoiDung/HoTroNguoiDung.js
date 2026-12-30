import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function HoTroNguoiDung() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Hotro');
                setDs(response.data);
            }
            catch (err) {
                if (err.response && err.response.data) {
                    toast.success(err.response.data, {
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
    }, []);
    const handleTraloi = (maht) => {
        navigate('/hotronguoidung/traloicauhoi', { state: { maht } });
    }
    const handleHuy = async (maht) => {
        const result = await Swal.fire({
            title: 'Xác nhận hủy',
            text: "Bạn có chắc chắn muốn hủy câu hỏi này?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: 'red',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Xác nhận',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post(`Hotro/huytraloi?maht=${maht}`, {}, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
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
            toast.error("Bạn đã hủy xác nhận!", {
                autoClose: 5000 // 5 giây
            });
        }
    }

    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>HỖ TRỢ NGƯỜI DÙNG</h1>
            <div style={{
                height: '650px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark"  style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã hỗ trợ</th>
                            <th>Tiêu đề</th>
                            <th>Nội dung</th>
                            <th>Trả lời</th>
                            <th>Trạng thái</th>
                            <th>Ghi chú</th>
                            <th style={{ textAlign: 'center' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.maht}</td>
                                    <td>{item.tieude}</td>
                                    <td>{item.noidung}</td>
                                    <td>{item.traloi}</td>
                                    <td>{item.tinhtrang ?
                                        <div style={{ color: 'green', fontWeight: 'bold' }}>Đã duyệt</div> :
                                        <div style={{ color: 'red', fontWeight: 'bold' }}>Chưa duyệt</div>}</td>
                                    <td>{item.ghichu}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        {
                                            item.ghichu === 'Câu hỏi bị hủy' ?
                                                <button className="btn" disabled
                                                    style={{ backgroundColor: 'lightgrey' }}>Đã hủy</button> :
                                                <div>
                                                    {
                                                        item.tinhtrang === true ?
                                                            null :
                                                            <div>
                                                                <button className="btn btn-danger"
                                                                    onClick={() => handleHuy(item.maht)}>Hủy</button><br />
                                                            </div>
                                                    }
                                                    <button className="btn btn-primary"
                                                        onClick={() => handleTraloi(item.maht)}>Trả lời</button><br />
                                                </div>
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
export default HoTroNguoiDung;
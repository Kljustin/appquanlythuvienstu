import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Api from "../Api/Api";
import noimage from '../asset/noimage.jpg';
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import ThanhLoading from "../ThanhLoading/ThanhLoading";

function ChiTietSach() {
    const location = useLocation();
    const { masach } = location.state ?? '';
    const [sach, setSach] = useState([]);
    const [loading, setLoading] = useState(true);
    const [soluong, setSoluong] = useState(1);
    const url = 'https://localhost:7143';
    const navigate = useNavigate();
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Trangchu/sach/${masach}`);
                setSach(response.data);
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
    }, [masach]);
    const handleThanhtoan = async (masach, dongia) => {
        const result = await Swal.fire({
            title: 'Xác nhận thanh toán',
            text: "Bạn có chắc chắn muốn tiến hành mua trực tuyến sách này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thanh toán',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                const response = await Api.post('Thanhtoan/create', {
                    mand: sessionStorage.getItem('ma'),
                    masach: masach,
                    dongia: dongia
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                window.location.href = response.data.paymenturl;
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
            }
        }
        else {
            toast.info('Bạn đã hủy xác nhận!', {
                autoClose: 5000
            });
        }
    }
    const handleSL = (e) => {
        if (e.target.value < 1) setSoluong(1);
        else setSoluong(e.target.value);
    }
    const handleDattruoc = async (masach, dongia) => {
        const result = await Swal.fire({
            title: 'Xác nhận đặt trước',
            text: "Bạn có chắc chắn muốn đặt trước sách này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Đặt trước',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post('Bansach/dattruoc', {
                    mand: sessionStorage.getItem('ma'),
                    masach: masach,
                    soluong: soluong,
                    dongia: dongia
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                window.location.href = "http://localhost:3001/thongbaott?dm=2";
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
            }
        }
        else {
            toast.info('Bạn đã hủy xác nhận!', {
                autoClose: 5000
            });
        }
    }
    const handleMuon = async () => {
        const result = await Swal.fire({
            title: 'Xác nhận mượn sách',
            text: "Bạn có chắc chắn muốn mượn sách này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Mượn',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                await Api.post('Muonsach/muonsachonline', {
                    mand: sessionStorage.getItem('ma'),
                    masach: masach,
                }, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/Trangchu');
                toast.success("Mượn thành công!", {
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
            <h1 style={{ fontWeight: 'bold' }}>THÔNG TIN SÁCH</h1>
            <div className="container-fluid" style={{ width: '100%', padding: '20px 0px' }}>
                <div className="row">
                    <div className="col-lg-6 col-md-12 col-sm-12 col-12">
                        <div style={{ width: '100%', height: '100%' }}>
                            <table style={{ width: '100%', textAlign: 'center', alignItems: 'center' }} className="table table-borderless">
                                <tbody>
                                    <tr>
                                        <td>
                                            {sach.biatrc ?
                                                <img src={url + sach.biatrc} className="img-fluid" alt="Bìa trước" style={{ height: '400px', width: 'auto' }} />
                                                :
                                                <img src={noimage} className="img-fluid" alt="Bìa trước" style={{ height: '400px', width: 'auto' }} />
                                            }
                                        </td>
                                        <td>
                                            {sach.biasau ?
                                                <img src={url + sach.biasau} className="img-fluid" alt="Bìa sau" style={{ height: '400px', width: 'auto' }} />
                                                :
                                                <img src={noimage} className="img-fluid" alt="Bìa sau" style={{ height: '400px', width: 'auto' }} />
                                            }
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 col-12" style={{ fontSize: 'large', width: '100%' }}>
                        <table className="table table-bordered table-striped">
                            <tbody>
                                <tr>
                                    <th style={{ width: '40%' }}>Tên sách:</th>
                                    <td>{sach.tensach}</td>
                                </tr>
                                <tr>
                                    <th>Mô tả:</th>
                                    <td>{sach.mota}</td>
                                </tr>
                                {
                                    sach.dangsach ?
                                        <tr>
                                            <th>Kho:</th>
                                            <td>{sach.soluong > 0 ? <div style={{ color: 'green', fontWeight: 'bold' }}>Còn hàng</div> :
                                                <div style={{ color: 'red', fontWeight: 'bold' }}>Hết hàng</div>}</td>
                                        </tr>
                                        : null
                                }
                                <tr>
                                    <th>Ngày phát hành:</th>
                                    <td>{sach.ngayphview}</td>
                                </tr>
                                <tr>
                                    <th>Tác giả:</th>
                                    <td>{sach.tentg}</td>
                                </tr>
                                <tr>
                                    <th>Nhà xuất bản:</th>
                                    <td>{sach.tennxb}</td>
                                </tr>
                                <tr>
                                    <th>Danh mục:</th>
                                    <td>{sach.tendm}</td>
                                </tr>
                                <tr>
                                    <th>Kệ sách:</th>
                                    <td>{sach.tenkesach}</td>
                                </tr>
                                <tr>
                                    <th>Loại sách:</th>
                                    <td>
                                        <div style={{ color: 'red', fontWeight: 'bold' }}>
                                            {sach.tenloaisach}
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <th>Đơn giá:</th>
                                    <td><div style={{ color: 'red', fontWeight: 'bold' }}>
                                        {sach.dongia}
                                    </div></td>
                                </tr>
                                {
                                    sach.dangsach ?
                                        <tr>
                                            <th>Mượn 1 quyển:</th>
                                            {
                                                sessionStorage.getItem('tokendn') ?
                                                    <td>{
                                                        sach.soluong > 0 ? <button className="btn btn-warning"
                                                            onClick={handleMuon}>Đăng ký mượn</button>
                                                            :
                                                            <button disabled className="btn" style={{ backgroundColor: 'lightgrey' }}>Hết hàng</button>
                                                    }</td>
                                                    :
                                                    <td><div style={{ fontWeight: 'bold', color: 'red' }}>Cần đăng nhập</div></td>
                                            }
                                        </tr>
                                        : null
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {
                !sessionStorage.getItem('ma') ?
                    <div style={{ color: 'red', textAlign: 'center', width: '100%' }}>
                        <strong>Bạn cần đăng nhập để thực hiện mua!</strong>
                    </div>
                    :
                    <div>
                        {
                            sach.dangsach ?
                                sach.soluong > 0 ?
                                    <div>
                                        <label><strong>Số lượng</strong></label>
                                        <input type="number"
                                            className="form-control"
                                            style={{ border: '1px solid black' }}
                                            min={1}
                                            max={100}
                                            value={soluong}
                                            required
                                            onInvalid={e => e.target.setCustomValidity('Số lượng không được để trống!')}
                                            onInput={e => e.target.setCustomValidity('')}
                                            onChange={handleSL}
                                        /><br />
                                        <button className="btn btn-danger form-control" onClick={() => handleDattruoc(masach, sach.dongia)}>Đặt trước</button>
                                    </div> :
                                    <button className="btn form-control" style={{ backgroundColor: 'lightgrey' }} disabled>Hết hàng</button>
                                :
                                <button className="btn btn-danger form-control"
                                    onClick={() => handleThanhtoan(masach, sach.dongia)}>Thanh toán bằng VNPAY</button>
                        }

                    </div>
            }
        </div>
    )
}
export default ChiTietSach;
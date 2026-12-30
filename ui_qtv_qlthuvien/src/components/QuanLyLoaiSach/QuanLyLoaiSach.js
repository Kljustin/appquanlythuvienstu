import React, { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function QuanLyLoaiSach() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [hienSach, setHienSach] = useState(false);
    const [sach, setSach] = useState([]);
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Loaisach');
                setDs(response.data);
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
    }, []);
    const handleThem = () => {
        navigate("/quanlyloaisach/themloaisach");
    }
    const handleXoa = (ma) => {
        navigate('/quanlyloaisach/xoaloaisach', { state: { ma } })
    }
    const handleAn = () => {
        setHienSach(false);
        setSach([]);
    }
    const handleHienSach = async (ma) => {
        try {
            const response = await Api.get(`Loaisach/sachtheoloai/${ma}`);
            setSach(response.data);
            setHienSach(true);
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
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>QUẢN LÝ LOẠI SÁCH</h1>
            <button className="btn btn-success" onClick={handleThem}>Thêm loại sách mới</button><br /><br />
            <div style={{
                height: '590px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
            }}>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                        <tr>
                            <th>Mã loại sách</th>
                            <th>Tên loại sách</th>
                            <th>Dạng sách</th>
                            <th>Số lượng sách</th>
                            <th style={{ textAlign: 'center', width: '15%' }}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            ds.map((item, index) => (
                                <React.Fragment key={index}>
                                    <tr>
                                        <td>{item.maloaisach}</td>
                                        <td>{item.tenloaisach}</td>
                                        <td>{item.dangsach === true ? 'Sách cuốn' : 'File'}</td>
                                        <td>
                                            <div style={{ color: 'green', fontWeight: 'bold' }}>
                                                {item.soluong} {item.dangsach ? ' cuốn' : ' file'}</div>
                                        </td>
                                        <td style={{ textAlign: 'center' }}>
                                            <button className="btn btn-danger form-control"
                                                onClick={() => handleXoa(item.maloaisach)}>Xóa</button>
                                            {
                                                item.soluong > 0 ?
                                                    sach.length > 0 && hienSach && item.maloaisach === sach[0].maloaisach ?
                                                        <button className="btn btn-secondary form-control"
                                                            onClick={() => handleAn(item.maloaisach)}>Ẩn sách ▲</button> :
                                                        <button className="btn btn-primary form-control"
                                                            onClick={() => handleHienSach(item.maloaisach)}>Hiện sách ▽
                                                        </button>
                                                    :
                                                    null
                                            }
                                        </td>
                                    </tr>
                                    {
                                        sach.length > 0 && hienSach && item.maloaisach === sach[0].maloaisach ?
                                            <tr>
                                                <td colSpan="5">
                                                    <div style={{
                                                        height: '200px', overflowY: 'auto', boxShadow: '0 0 8px black',
                                                        borderRadius: '10px',
                                                        scrollbarWidth: 'thin',
                                                        scrollbarColor: '#b5b5b5 transparent',
                                                        scrollBehavior: 'smooth',
                                                    }}>
                                                        <table style={{ width: '100%' }} className="table table-bordered">
                                                            <thead
                                                                style={{ position: 'sticky', top: 0, zIndex: 2, backgroundColor: 'lightgrey' }}>
                                                                <tr>
                                                                    <th>Mã sách</th>
                                                                    <th>Tên sách</th>
                                                                    <th>Tác giả</th>
                                                                    <th>Ngày phát hành</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody className="table-light">
                                                                {
                                                                    sach.map((s, idx) => (
                                                                        <tr key={idx}>
                                                                            <td>
                                                                                {s.masach}
                                                                            </td>
                                                                            <td>{s.tensach}</td>
                                                                            <td>{s.tentg}</td>
                                                                            <td>{s.ngayphview}</td>
                                                                        </tr>
                                                                    ))
                                                                }
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </td>
                                            </tr>
                                            : null
                                    }
                                </React.Fragment>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default QuanLyLoaiSach;
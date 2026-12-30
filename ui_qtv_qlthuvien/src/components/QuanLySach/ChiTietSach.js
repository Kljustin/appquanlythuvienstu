import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useLocation } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function ChiTietSach() {
    const location = useLocation();
    const { ma } = location.state ?? '';
    const [loading, setLoading] = useState(true);
    const [item, setItem] = useState([]);
    const url = 'https://localhost:7143';
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Sach/${ma}`);
                setItem(response.data);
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
    }, [ma]);
    if (loading) {
        return <ThanhLoading />;
    }

    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>CHI TIẾT SÁCH</h1>
            <table className="table table-bordered table-striped">
                <tbody>
                    <tr>
                        <th style={{ width: '30%' }}>Mã sách</th>
                        <td>{item.masach}</td>
                    </tr>
                    <tr>
                        <th>Tên sách</th>
                        <td>{item.tensach}</td>
                    </tr>
                    <tr>
                        <th>Mô tả</th>
                        <td>{item.mota}</td>
                    </tr>
                    <tr>
                        <th>Số lượng</th>
                        <td>{item.soluong}</td>
                    </tr>
                    <tr>
                        <th>Lượng tồn</th>
                        <td>{item.luongton}</td>
                    </tr>
                    <tr>
                        <th>Đơn giá</th>
                        <td>{item.dongia}</td>
                    </tr>
                    <tr>
                        <th>Mã ISBN</th>
                        <td>{item.isbn}</td>
                    </tr>
                    <tr>
                        <th>Ngày phát hành</th>
                        <td>{item.ngayph}</td>
                    </tr>
                    <tr>
                        <th>Trạng thái phát hành sách</th>
                        <td>{item.phathanh ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đã phát hành</div>
                            : <div style={{ fontWeight: 'bold', color: 'red' }}>Chưa phát hành</div>}</td>
                    </tr>
                    <tr>
                        <th>Hình ảnh bìa trước</th>
                        <td>{
                            item.biatrc ? <img src={url + item.biatrc} alt="bìa trước" style={{ width: '100px' }} />
                                : 'Không có hình ảnh'
                        }</td>
                    </tr>
                    <tr>
                        <th>Hình ảnh bìa sau</th>
                        <td>{
                            item.biasau ? <img src={url + item.biasau} alt="bìa trước" style={{ width: '100px' }} />
                                : 'Không có hình ảnh'
                        }</td>
                    </tr>
                    <tr>
                        <th>File sách</th>
                        <td>{
                            item.filesach ? <a href={url + item.filesach} download>Tải file sách</a>
                                : 'Không có file'
                        }</td>
                    </tr>
                    <tr>
                        <th>Công khai</th>
                        <td>{item.congkhai ? <div style={{ fontWeight: 'bold', color: 'green' }}>Công khai bán</div>
                            : <div style={{ fontWeight: 'bold', color: 'red' }}>Không công khai</div>}</td>
                    </tr>
                    <tr>
                        <th>Trạng thái hàng</th>
                        <td>{item.trangthai ? <div style={{ fontWeight: 'bold', color: 'green' }}>Còn hàng</div>
                            : <div style={{ fontWeight: 'bold', color: 'red' }}>Ít hơn tồn</div>}</td>
                    </tr>
                    <tr>
                        <th>Ghi chú</th>
                        <td>{item.ghichu}</td>
                    </tr>
                    <tr>
                        <th>Mã tác giả</th>
                        <td>{item.matg}</td>
                    </tr>
                    <tr>
                        <th>Mã nhà xuất bản</th>
                        <td>{item.manxb}</td>
                    </tr>
                    <tr>
                        <th>Mã danh mục</th>
                        <td>{item.madm}</td>
                    </tr>
                    <tr>
                        <th>Mã kệ sách</th>
                        <td>{item.makesach}</td>
                    </tr>
                    <tr>
                        <th>Mã loại sách</th>
                        <td>{item.maloaisach}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}
export default ChiTietSach;
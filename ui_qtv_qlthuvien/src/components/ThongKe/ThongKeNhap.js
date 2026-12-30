import { useEffect, useState } from "react";
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";

function ThongKeNhap() {
    const [item, setItem] = useState([]);
    const [em, setEm] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get('Thongke/cannhap');
                setItem(response.data);
            }
            catch (err) {
                if (err.response && err.response.data) {
                    setEm(err.response.data);
                } else {
                    setEm('Có lỗi xảy ra khi kết nối server!');
                }
            }
            finally {
                setLoading(false);
            }
        }
        getData();
    })
    if (loading) {
        return <ThanhLoading/>;
    }
    return (
        <div>
            {em && <div style={{ color: 'red' }}>Lỗi: {em}<br /><br /></div>}
            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Mã sách</th>
                        <th>Tên sách</th>
                        <th>Số lượng</th>
                        <th>Lượng tồn</th>
                        <th>ISBN</th>
                        <th>Trạng thái</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        item.map((it, index) => (
                            <tr key={index}>
                                <td>{it.masach}</td>
                                <td>{it.tensach}</td>
                                <td>{it.soluong}</td>
                                <td>{it.luongton}</td>
                                <td>{it.isbn}</td>
                                <td>{
                                    it.soluong === 0 ?
                                        <div style={{ fontWeight: 'bold', color: 'black' }}>Hết hàng ☠️</div>
                                        :
                                        it.trangthai ? <div style={{ fontWeight: 'bold', color: 'green' }}>Còn hàng</div>
                                            : <div style={{ fontWeight: 'bold', color: 'red' }}>Ít hơn tồn ⚠️</div>
                                }</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default ThongKeNhap;
import { useEffect, useState } from "react";
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";

function ThongKeMuon(){
    const [item, setItem] = useState([]);
    const [em, setEm] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(()=>{
        const getData = async () =>{
            try{
                const response = await Api.get('Thongke/dangmuon');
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
                        <th>Tên người dùng</th>
                        <th>Tên sách</th>
                        <th>Số lượng</th>
                        <th>Ngày trả</th>
                        <th>Trạng thái</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        item.map((it, index)=>(
                            <tr key={index}>
                                <td>{it.tennd}</td>
                                <td>{it.tensach}</td>
                                <td>{it.soluong}</td>
                                <td>{it.ngaytra}</td>
                                <td>{!it.trangthai? <div style={{fontWeight:'bold', color:'green'}}>Đang mượn 🤓</div>
                                :<div style={{fontWeight:'bold', color:'red'}}>Đã trả ✅</div>}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default ThongKeMuon;
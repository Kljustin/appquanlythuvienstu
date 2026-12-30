import { useLocation } from "react-router-dom";

function ChiTietHoTro(){
    const location = useLocation();
    const {obj} = location.state || [];
    return (
        <div>
            <h1>NỘI DUNG HỖ TRỢ</h1>
            <h3>Tiêu đề</h3>
            <input type="text" className="form-control" style={{border:'1px solid black'}} value={obj.tieude} readOnly/><br/>
            <h3>Nội dung</h3>
            <input type="text" className="form-control" style={{border:'1px solid black'}} value={obj.noidung} readOnly/><br/>
            <h3>Câu trả lời</h3>
            <textarea className="form-control" style={{border:'1px solid black', height:'100px'}} value={obj.traloi} readOnly/><br/>
            <h3>Ghi chú</h3>
            <input type="text" className="form-control" style={{border:'1px solid black'}} value={obj.ghichu} readOnly/><br/>
        </div>
    )
}
export default ChiTietHoTro;
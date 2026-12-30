import Swal from "sweetalert2";
import { dangxuat } from "./DangXuatAdmin"

function TrangDangXuat() {
    const handleDangxuat = async () => {
        const resultDN = await Swal.fire({
                title: 'Đăng xuất',
                text: "Bạn có chắc muốn đăng xuất?",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: 'red',
                cancelButtonColor: 'blue',
                confirmButtonText: 'Dăng xuất',
                cancelButtonText: 'Hủy'
            })
            if (resultDN.isConfirmed) {
                dangxuat();
            }
    }
    return (
        <div>
            <h1 style={{fontWeight:'bold'}}>ĐĂNG XUẤT KHỎI HỆ THỐNG</h1>
            <button className="btn btn-danger" onClick={handleDangxuat}>Đăng xuất</button>
        </div>
    )
}
export default TrangDangXuat;
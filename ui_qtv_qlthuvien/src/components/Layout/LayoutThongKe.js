import { Outlet, useLocation, useNavigate } from "react-router-dom";
import './css/LayoutThongKe.css';
import { useEffect, useState } from "react";
import Api from "../Api/Api";
function LayoutThongKe(){
    const location = useLocation();
    const navigate = useNavigate();
    const [muon, setMuon] = useState(0);
    const [quahan, setQuahan] = useState(0);
    const [nhap, setNhap] = useState(0);
    const [tra, setTra] = useState(0);
    useEffect(()=>{
        const getData = async ()=>{
            try{
                const response = await Api.get('Thongke/soluongtong');
                setMuon(response.data.muon);
                setQuahan(response.data.quahan);
                setNhap(response.data.nhap);
                setTra(response.data.tra);
            }
            catch{
                return;
            }
        }
        getData();
    });
    return (
        <div>
            <h1 style={{fontWeight:'bold'}}>THỐNG KÊ</h1>
            <table className="table table-borderless bang_thke">
                <tbody>
                    <tr>
                        <td>
                            <button className="btn form-control"
                            style={{
                                        backgroundColor: location.pathname.startsWith('/thongke/thongkemuon') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/thongke/thongkemuon')}}>Đang mượn ({muon})</button>
                        </td>
                        <td>
                            <button className="btn form-control"
                            style={{
                                        backgroundColor: location.pathname.startsWith('/thongke/thongketra') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/thongke/thongketra')}}>Đã trả ({tra})</button>
                        </td>
                        <td>
                            <button className="btn form-control"
                            style={{
                                        backgroundColor: location.pathname.startsWith('/thongke/thongkequahan') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/thongke/thongkequahan')}}>Quá hạn ({quahan})</button>
                        </td>
                        <td>
                            <button className="btn form-control"
                            style={{
                                        backgroundColor: location.pathname.startsWith('/thongke/thongkecannhap') ? "#ed504e" : ""
                                    }}
                                    onClick={()=>{navigate('/thongke/thongkecannhap')}}>Sách cần nhập ({nhap})</button>
                        </td>
                    </tr>
                </tbody>
            </table>
            <div style={{width:'100%'}}>
                <Outlet/>
            </div>
        </div>
    )
}
export default LayoutThongKe;
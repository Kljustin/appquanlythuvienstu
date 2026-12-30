import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function HoTro() {
    const [ds, setDs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tieude, setTieude] = useState('');
    const [noidung, setNoidung] = useState('');
    const navigate = useNavigate();
    console.log(sessionStorage.getItem('ma'))
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await Api.get(`Hotro/danhsach/${sessionStorage.getItem('ma')}`);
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
    const handleTieude = (e) => {
        setTieude(e.target.value);
    }
    const handleNoidung = (e) => {
        setNoidung(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await Api.post('Hotro', {
                tieude: tieude,
                noidung: noidung,
                mand: sessionStorage.getItem('ma'),
            });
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
    const handleCT = (td, nd, trl, gc) => {
        const obj = {
            tieude: td,
            noidung: nd,
            traloi: trl,
            ghichu: gc

        }
        navigate('/hotro/chitiethotro', { state: { obj } })
    }
    if (loading) {
        return <ThanhLoading />;
    }
    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ fontWeight: 'bold', padding: '20px 0px' }}>HỖ TRỢ</h1>
            {
                !sessionStorage.getItem('ma') ?
                    <div style={{ fontSize: 'large', fontWeight: 'bold', color: 'red' }}>Bạn cần đăng nhập để thực hiện chức năng này!</div>
                    :
                    <>
                        <div style={{
                            height: '250px', overflowY: 'auto', boxShadow: '0 0 8px black', borderRadius: '10px',
                            scrollbarWidth: 'thin', scrollbarColor: '#b5b5b5 transparent', scrollBehavior: 'smooth'
                        }}>
                            <table className="table table-striped table-bordered">
                                <thead className="table-dark" style={{ position: 'sticky', top: 0 }}>
                                    <tr>
                                        <th>Mã số</th>
                                        <th>Tiêu đề</th>
                                        <th>Ghi chú</th>
                                        <th>Trả lời</th>
                                        <th>Trạng thái</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        ds.map((item, index) => (
                                            <tr key={index}>
                                                <td>{item.maht}</td>
                                                <td>{item.tieude}</td>
                                                <td>{item.ghichu}</td>
                                                <td>{item.traloi}</td>
                                                <td>{item.tinhtrang ? <div style={{ fontWeight: 'bold', color: 'green' }}>Đã duyệt</div> :
                                                    <div style={{ fontWeight: 'bold', color: 'red' }}>Chưa duyệt</div>}</td>
                                                <td>
                                                    <button className="btn btn-primary" onClick={() => handleCT(item.tieude, item.noidung, item.traloi, item.ghichu)}>Chi tiết</button>
                                                </td>
                                            </tr>
                                        ))
                                    }
                                </tbody>
                            </table>
                        </div><br />
                        <div>
                            <h1 style={{ fontWeight: 'bold', padding: '20px 0px' }}>GỬI CÂU HỎI</h1>
                            <form onSubmit={handleSubmit}>
                                <label><strong>Tiêu đề</strong></label>
                                <input type="text" className="form-control"
                                    style={{ border: '1px solid black' }}
                                    placeholder="Nhập tiêu đề"
                                    required
                                    onInvalid={e => e.target.setCustomValidity('Tiêu đề không được để trống!')}
                                    onInput={e => e.target.setCustomValidity('')}
                                    onChange={handleTieude} /><br />
                                <label><strong>Nội dung</strong></label>
                                <textarea type="text" className="form-control"
                                    style={{ height: '100px', border: '1px solid black', textAlign: 'justify' }}
                                    placeholder="Nhập nội dung"
                                    required
                                    onInvalid={e => e.target.setCustomValidity('Nội dung không được để trống!')}
                                    onInput={e => e.target.setCustomValidity('')}
                                    onChange={handleNoidung}></textarea><br />
                                <button className="btn btn-success form-control">Gửi</button>
                            </form>
                        </div>
                    </>
            }
        </div>
    )
}
export default HoTro;
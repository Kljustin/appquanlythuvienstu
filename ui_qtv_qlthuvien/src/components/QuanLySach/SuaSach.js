import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useLocation, useNavigate } from "react-router-dom";
import Select from "react-select";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function SuaSach() {
    const location = useLocation();
    const { ma } = location.state ?? '';
    const [tensach, setTensach] = useState('');
    const [mota, setMota] = useState('');
    const [luongton, setLuongton] = useState(0);
    const [dongia, setDongia] = useState(0);
    const [isbn, setIsbn] = useState('');
    const [ngayph, setNgayph] = useState('');
    const [phathanh, setPhathanh] = useState(true);
    const [biatrc, setBiatrc] = useState(null);
    const [biasau, setBiasau] = useState(null);
    const [filesach, setFilesach] = useState(null);
    const [congkhai, setCongkhai] = useState(true);
    const trangthai = false;
    const [ghichu, setGhichu] = useState('');
    const [matg, setMatg] = useState('');
    const [manxb, setManxb] = useState('');
    const [madm, setMadm] = useState('');
    const [makesach, setMakesach] = useState('');
    const [maloaisach, setMaloaisach] = useState('');

    const navigate = useNavigate();

    const [tg, setOptions1] = useState([]);
    const [nxb, setOptions2] = useState([]);
    const [dm, setOptions3] = useState([]);
    const [ks, setOptions4] = useState([]);
    const [ls, setOptions5] = useState([]);

    const [sltg, setSltg] = useState([]);
    const [slnxb, setSlnxb] = useState([]);
    const [sldm, setSldm] = useState([]);
    const [slks, setSlks] = useState([]);
    const [slls, setSlls] = useState([]);

    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [res1, res2, res3, res4, res5, res6] = await Promise.all([
                    Api.get('/Tacgia'),
                    Api.get('/Nhaxuatban'),
                    Api.get('/Danhmuc'),
                    Api.get('/Kesach'),
                    Api.get('/Loaisach'),
                    Api.get(`Sach/${ma}`)
                ]);
                setTensach(res6.data.tensach);
                setMota(res6.data.mota);
                setLuongton(res6.data.luongton);
                setDongia(res6.data.dongia);
                setIsbn(res6.data.isbn);
                const nph = new Date(res6.data.ngayph).toISOString().split('T')[0];
                setNgayph(nph);
                setPhathanh(res6.data.phathanh);
                setCongkhai(res6.data.congkhai);
                setGhichu(res6.data.ghichu);
                setMatg(res6.data.matg);
                setManxb(res6.data.manxb);
                setMadm(res6.data.madm);
                setMakesach(res6.data.makesach);
                setMaloaisach(res6.data.maloaisach);

                const converted1 = res1.data.map(item => ({
                    value: item.matg,
                    label: item.tentg
                }));

                const converted2 = res2.data.map(item => ({
                    value: item.manxb,
                    label: item.tennxb
                }));
                const converted3 = res3.data.map(item => ({
                    value: item.madm,
                    label: item.tendm
                }));
                const converted4 = res4.data.map(item => ({
                    value: item.makesach,
                    label: item.tenkesach
                }));
                const converted5 = res5.data.map(item => ({
                    value: item.maloaisach,
                    label: item.tenloaisach
                }));
                setOptions1(converted1);
                const selected = converted1.find(o => o.value === res6.data.matg);
                setSltg(selected);
                setOptions2(converted2);
                const selected2 = converted2.find(o => o.value === res6.data.manxb);
                setSlnxb(selected2);
                setOptions3(converted3);
                const selected3 = converted3.find(o => o.value === res6.data.madm);
                setSldm(selected3);
                setOptions4(converted4);
                const selected4 = converted4.find(o => o.value === res6.data.makesach);
                setSlks(selected4);
                setOptions5(converted5);
                const selected5 = converted5.find(o => o.value === res6.data.maloaisach);
                setSlls(selected5);
            } catch (error) {
                toast.error("Lỗi đọc dữ liệu!", {
                    autoClose: 5000
                });
            }
            finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [ma]);

    const handleTensach = (e) => {
        e.preventDefault();
        setTensach(e.target.value);
    }
    const handleMota = (e) => {
        e.preventDefault();
        setMota(e.target.value);
    }
    const handleLuongton = (e) => {
        e.preventDefault();
        setLuongton(e.target.value);
    }
    const handleDongia = (e) => {
        e.preventDefault();
        setDongia(e.target.value);
    }
    const handleIsbn = (e) => {
        e.preventDefault();
        setIsbn(e.target.value);
    }
    const handleNgayph = (e) => {
        e.preventDefault();
        setNgayph(e.target.value);
    }
    const handlePhathanh = (e) => {
        e.preventDefault();
        setPhathanh(e.target.value);
    }
    const handleBiatrc = (e) => {
        e.preventDefault();
        setBiatrc(e.target.files[0]);
    }
    const handleBiasau = (e) => {
        e.preventDefault();
        setBiasau(e.target.files[0]);
    }
    const handleFilesach = (e) => {
        e.preventDefault();
        setFilesach(e.target.files[0]);
    }
    const handleCongkhai = (e) => {
        e.preventDefault();
        setCongkhai(e.target.value);
    }
    const handleGhichu = (e) => {
        e.preventDefault();
        setGhichu(e.target.value);
    }
    const handleTacgia = (e) => {
        setSltg(e);
        setMatg(e?.value);
    }
    const handleNXB = (e) => {
        setSlnxb(e);
        setManxb(e?.value);
    }
    const handleDanhmuc = (e) => {
        setSldm(e);
        setMadm(e?.value);
    }
    const handleKesach = (e) => {
        setSlks(e);
        setMakesach(e?.value);
    }
    const handleLoaisach = (e) => {
        setSlls(e);
        setMaloaisach(e?.value);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận sửa',
            text: "Bạn có chắc chắn muốn sửa sách này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Sửa',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                const formData = new FormData();
                formData.append('tensach', tensach);
                formData.append('mota', mota);
                formData.append('soluong', 0);
                formData.append('luongton', luongton);
                formData.append('dongia', dongia);
                formData.append('isbn', isbn);
                formData.append('ngayph', ngayph);
                formData.append('phathanh', phathanh);
                formData.append('biatrc', biatrc);
                formData.append('biasau', biasau);
                formData.append('filesach', filesach);
                formData.append('congkhai', congkhai);
                formData.append('trangthai', trangthai);
                formData.append('ghichu', ghichu);
                formData.append('matg', matg);
                formData.append('manxb', manxb);
                formData.append('madm', madm);
                formData.append('makesach', makesach);
                formData.append('maloaisach', maloaisach);
                await Api.put(`Sach/${ma}`, formData, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlysach');
                toast.success("Sửa sách thành công!", {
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
            toast.info('Bạn đã hủy xác nhận!', {
                autoClose: 5000
            });
        }
    }
    const customStyles = {
        menuList: (provided) => ({
            ...provided,
            maxHeight: '150px',
            overflowY: 'auto',
        }),
        control: (provided) => ({
            ...provided,
            border: '1px solid black',
        }),
    };
    return (
        <div>
            <h1 style={{ fontWeight: 'bold' }}>SỬA SÁCH</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Tên sách</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập tên sách"
                    required
                    onInvalid={e => e.target.setCustomValidity('Tên nhà cung cấp không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control"
                    value={tensach}
                    onChange={handleTensach} /><br />

                <label><strong>Mô tả ngắn</strong></label>
                <textarea style={{ border: '1px solid black', height: '100px' }}
                    placeholder="Nhập mô tả về sách"
                    className="form-control"
                    value={mota}
                    onChange={handleMota} /><br />

                <label><strong>Lượng tồn</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="number" style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Lượng tồn không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    min="0"
                    value={luongton}
                    className="form-control"
                    onChange={handleLuongton} /><br />

                <label><strong>Đơn giá</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="number" style={{ border: '1px solid black' }}
                    required
                    onInvalid={e => e.target.setCustomValidity('Đơn giá không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    min="0"
                    value={dongia}
                    className="form-control"
                    onChange={handleDongia} /><br />

                <label><strong>Mã ISBN</strong></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập mã ISBN"
                    className="form-control"
                    value={isbn}
                    onChange={handleIsbn} /><br />

                <label><strong>Ngày phát hành sách</strong></label>
                <input type="date" style={{ border: '1px solid black' }}
                    className="form-control"
                    value={ngayph}
                    onChange={handleNgayph} /><br />

                <label><strong>Trạng thái phát hành <span style={{ color: 'red' }}>*</span></strong></label>
                <select style={{ border: '1px solid black' }} value={phathanh}
                    className="form-control" onChange={handlePhathanh}>
                    <option value={true}>Công khai</option>
                    <option value={false}>Không phát hành</option>
                </select>
                <br />

                <label><strong>Hình ảnh bìa trước</strong></label>
                <input type="file" style={{ border: '1px solid black' }}
                    className="form-control" onChange={handleBiatrc} /><br />

                <label><strong>Hình ảnh bìa sau</strong></label>
                <input type="file" style={{ border: '1px solid black' }}
                    className="form-control" onChange={handleBiasau} /><br />

                <label><strong>File sách</strong></label>
                <input type="file" style={{ border: '1px solid black' }}
                    className="form-control" onChange={handleFilesach} /><br />

                <label><strong>Trạng thái công khai <span style={{ color: 'red' }}>*</span></strong></label>
                <select style={{ border: '1px solid black' }} value={congkhai}
                    className="form-control" onChange={handleCongkhai}>
                    <option value={true}>Công khai</option>
                    <option value={false}>Không công khai</option>
                </select>
                <br />

                <label><strong>Ghi chú</strong></label>
                <textarea style={{ border: '1px solid black', height: '100px' }}
                    placeholder="Nhập ghi chú thêm"
                    value={ghichu}
                    className="form-control" onChange={handleGhichu} /><br />

                <label><strong>Tác giả sách <span style={{ color: 'red' }}>*</span></strong></label>
                <Select
                    options={tg}
                    value={sltg}
                    placeholder={loading ? 'Đang tải...' : 'Chọn tác giả'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    onChange={handleTacgia}
                />
                <br />

                <label><strong>Nhà xuất bản sách <span style={{ color: 'red' }}>*</span></strong></label>
                <Select
                    options={nxb}
                    value={slnxb}
                    placeholder={loading ? 'Đang tải...' : 'Chọn nhà xuất bản'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    onChange={handleNXB}
                />
                <br />

                <label><strong>Danh mục sách <span style={{ color: 'red' }}>*</span></strong></label>
                <Select
                    options={dm}
                    value={sldm}
                    placeholder={loading ? 'Đang tải...' : 'Chọn danh mục'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    onChange={handleDanhmuc}
                />
                <br />

                <label><strong>Kệ sách <span style={{ color: 'red' }}>*</span></strong></label>
                <Select
                    options={ks}
                    value={slks}
                    placeholder={loading ? 'Đang tải...' : 'Chọn kệ sách'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    onChange={handleKesach}
                />
                <br />

                <label><strong>Loại sách <span style={{ color: 'red' }}>*</span></strong></label>
                <Select
                    options={ls}
                    value={slls}
                    placeholder={loading ? 'Đang tải...' : 'Chọn loại sách'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    onChange={handleLoaisach}
                />
                <br />
                <button className="btn btn-success form-control" style={{ marginBottom: '50px' }}>Xác nhận sửa</button>
            </form>
        </div>
    )
}
export default SuaSach;
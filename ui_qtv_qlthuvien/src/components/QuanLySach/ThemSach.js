import { useEffect, useState } from "react";
import Api from "../Api/Api";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { dangxuat } from "../DangNhapAdmin/DangXuatAdmin";

function ThemSach() {
    const [tensach, setTensach] = useState('');
    const [mota, setMota] = useState('');
    const [soluong, setSoluong] = useState(0);
    const [luongton, setLuongton] = useState(0);
    const [dongia, setDongia] = useState(0);
    const [isbn, setIsbn] = useState('');
    const [ngayph, setNgayph] = useState('');
    const [phathanh, setPhathanh] = useState(true);
    const [biatrc, setBiatrc] = useState(null);
    const [biasau, setBiasau] = useState(null);
    const [filesach, setFilesach] = useState(null);
    const [congkhai, setCongkhai] = useState(true);
    const [ghichu, setGhichu] = useState('');
    const [matg, setMatg] = useState('');
    const [manxb, setManxb] = useState('');
    const [madm, setMadm] = useState('');
    const [makesach, setMakesach] = useState('');
    const [maloaisach, setMaloaisach] = useState('');

    const navigate = useNavigate();

    const [data1, setData1] = useState([]);
    const [data2, setData2] = useState([]);
    const [data3, setData3] = useState([]);
    const [data4, setData4] = useState([]);
    const [data5, setData5] = useState([]);

    const [tg, setOptions1] = useState([]);
    const [nxb, setOptions2] = useState([]);
    const [dm, setOptions3] = useState([]);
    const [ks, setOptions4] = useState([]);
    const [ls, setOptions5] = useState([]);

    const [dangsach, setDangsach] = useState(true);

    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [res1, res2, res3, res4, res5] = await Promise.all([
                    Api.get('/Tacgia'),
                    Api.get('/Nhaxuatban'),
                    Api.get('/Danhmuc'),
                    Api.get('/Kesach'),
                    Api.get('/Loaisach'),
                ]);

                setData1(res1.data);
                setData2(res2.data);
                setData3(res3.data);
                setData4(res4.data);
                setData5(res5.data);
                const converted1 = data1.map(item => ({
                    value: item.matg,
                    label: item.tentg
                }));
                const converted2 = data2.map(item => ({
                    value: item.manxb,
                    label: item.tennxb
                }));
                const converted3 = data3.map(item => ({
                    value: item.madm,
                    label: item.tendm
                }));
                const converted4 = data4.map(item => ({
                    value: item.makesach,
                    label: item.tenkesach
                }));
                const converted5 = data5.map(item => ({
                    value: item.maloaisach,
                    label: item.tenloaisach,
                    dang: item.dangsach
                }));
                setOptions1(converted1);
                setOptions2(converted2);
                setOptions3(converted3);
                setOptions4(converted4);
                setOptions5(converted5);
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
    }, [data1, data2, data3, data4, data5]);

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
        e.target.value < 0 ? setLuongton(0) : setLuongton(e.target.value);
    }
    const handleSoluong = (e) => {
        e.preventDefault();
        e.target.value < 0 ? setSoluong(0) : setSoluong(e.target.value);
    }
    const handleDongia = (e) => {
        e.preventDefault();
        e.target.value < 0 ? setDongia(0) : setDongia(e.target.value);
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
        const file = e.target.files[0];
        const maxSize = 10 * 1024 * 1024;
        const allowedType = "image/jpeg";

        if (file) {
            if (file.type !== allowedType) {
                toast.error("Chỉ cho phép file jpg!", {
                    autoClose: 5000
                });
                e.target.value = null;
                return;
            }

            if (file.size > maxSize) {
                toast.error("File quá lớn, kích thước tối đa là 10mb!", {
                    autoClose: 5000
                });
                e.target.value = null;
                return;
            }

            setBiatrc(file);
        }
    }
    const handleBiasau = (e) => {
        e.preventDefault();
        const file = e.target.files[0];
        const maxSize = 10 * 1024 * 1024;
        const allowedType = "image/jpeg";

        if (file) {
            if (file.type !== allowedType) {
                toast.error("Chỉ cho phép file jpg!", {
                    autoClose: 5000
                });
                e.target.value = null;
                return;
            }

            if (file.size > maxSize) {
                toast.error("File quá lớn, kích thước tối đa là 10mb!", {
                    autoClose: 5000
                });
                e.target.value = null;
                return;
            }

            setBiasau(file);
        }
    }
    const handleFilesach = (e) => {
        e.preventDefault();
        const file = e.target.files[0];
        setFilesach(file);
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
        setMatg(e?.value);
    }
    const handleNXB = (e) => {
        setManxb(e?.value);
    }
    const handleDanhmuc = (e) => {
        setMadm(e?.value);
    }
    const handleKesach = (e) => {
        setMakesach(e?.value);
    }
    const handleLoaisach = (e) => {
        setMaloaisach(e?.value);
        setDangsach(e?.dang);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await Swal.fire({
            title: 'Xác nhận thêm',
            text: "Bạn có chắc chắn muốn thêm sách này?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'grey',
            confirmButtonText: 'Thêm',
            cancelButtonText: 'Hủy'
        })
        if (result.isConfirmed) {
            try {
                const formData = new FormData();
                formData.append('tensach', tensach);
                formData.append('mota', mota);
                formData.append('soluong', soluong);
                formData.append('luongton', luongton);
                formData.append('dongia', dongia);
                formData.append('isbn', isbn);
                formData.append('ngayph', ngayph);
                formData.append('phathanh', phathanh);
                formData.append('biatrc', biatrc);
                formData.append('biasau', biasau);
                formData.append('filesach', filesach);
                formData.append('congkhai', congkhai);
                formData.append('trangthai', soluong > luongton ? true : false);
                formData.append('ghichu', ghichu);
                formData.append('matg', matg);
                formData.append('manxb', manxb);
                formData.append('madm', madm);
                formData.append('makesach', makesach);
                formData.append('maloaisach', maloaisach);
                await Api.post('Sach', formData, {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('tokendn')}`
                    }
                });
                navigate('/quanlysach');
                toast.success("Thêm sách thành công!", {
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
            <h1 style={{ fontWeight: 'bold' }}>THÊM SÁCH</h1>
            <form onSubmit={handleSubmit}>
                <label><strong>Loại sách <span style={{ color: 'red' }}>*</span></strong></label>
                <Select
                    options={ls}
                    placeholder={loading ? 'Đang tải...' : 'Chọn loại sách'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    onChange={handleLoaisach}
                />
                <br />
                <label><strong>Tên sách</strong> <span style={{ color: 'red' }}>*</span></label>
                <input type="text" style={{ border: '1px solid black' }}
                    placeholder="Nhập tên sách"
                    required
                    onInvalid={e => e.target.setCustomValidity('Tên nhà cung cấp không được để trống!')}
                    onInput={e => e.target.setCustomValidity('')}
                    className="form-control"
                    onChange={handleTensach} /><br />

                <label><strong>Mô tả ngắn</strong></label>
                <textarea style={{ border: '1px solid black', height: '100px' }}
                    placeholder="Nhập mô tả về sách"
                    className="form-control"
                    onChange={handleMota} /><br />

                {
                    dangsach ?
                        <>
                            <label><strong>Lượng tồn</strong> <span style={{ color: 'red' }}>*</span></label>
                            <input type="number" style={{ border: '1px solid black' }}
                                required
                                onInvalid={e => e.target.setCustomValidity('Lượng tồn không được để trống!')}
                                onInput={e => e.target.setCustomValidity('')}
                                min="0"
                                value={luongton}
                                className="form-control"
                                onChange={handleLuongton} /><br />
                            <label><strong>Số lượng</strong> <span style={{ color: 'red' }}>*</span></label>
                            <input type="number" style={{ border: '1px solid black' }}
                                required
                                onInvalid={e => e.target.setCustomValidity('Số lượng không được để trống!')}
                                onInput={e => e.target.setCustomValidity('')}
                                min="0"
                                value={soluong}
                                className="form-control"
                                onChange={handleSoluong} /><br />
                        </> : null
                }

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
                    onChange={handleIsbn} /><br />

                <label><strong>Ngày phát hành sách</strong></label>
                <input type="date" style={{ border: '1px solid black' }}
                    className="form-control"
                    onChange={handleNgayph} /><br />

                <label><strong>Trạng thái phát hành <span style={{ color: 'red' }}>*</span></strong></label>
                <select style={{ border: '1px solid black' }}
                    className="form-control" onChange={handlePhathanh}>
                    <option value={true}>Phát hành</option>
                    <option value={false}>Không phát hành</option>
                </select>
                <br />

                <label><strong>Hình ảnh bìa trước</strong></label>
                <input type="file" style={{ border: '1px solid black' }}
                    className="form-control" onChange={handleBiatrc} /><br />

                <label><strong>Hình ảnh bìa sau</strong></label>
                <input type="file" style={{ border: '1px solid black' }}
                    className="form-control" onChange={handleBiasau} /><br />

                {
                    dangsach ?
                        null :
                        <>
                            <label><strong>File sách</strong></label>
                            <input type="file" style={{ border: '1px solid black' }}
                                className="form-control" onChange={handleFilesach} /><br />
                        </>
                }

                <label><strong>Trạng thái công khai <span style={{ color: 'red' }}>*</span></strong></label>
                <select style={{ border: '1px solid black' }}
                    className="form-control" onChange={handleCongkhai}>
                    <option value={true}>Công khai</option>
                    <option value={false}>Không phát hành</option>
                </select>
                <br />

                <label><strong>Ghi chú</strong></label>
                <textarea style={{ border: '1px solid black', height: '100px' }}
                    placeholder="Nhập ghi chú thêm"
                    className="form-control" onChange={handleGhichu} /><br />

                <label><strong>Tác giả sách <span style={{ color: 'red' }}>*</span></strong></label>
                <Select
                    options={tg}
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
                    placeholder={loading ? 'Đang tải...' : 'Chọn kệ sách'}
                    styles={customStyles}
                    isSearchable={true}
                    isDisabled={loading}
                    onChange={handleKesach}
                />
                <br />


                <button className="btn btn-success form-control" style={{ marginBottom: '50px' }}>Xác nhận thêm</button>
            </form>
        </div>
    )
}
export default ThemSach;
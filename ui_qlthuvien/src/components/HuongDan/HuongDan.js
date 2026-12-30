function HuongDan(){
    return (
        <div>
            <h1 style={{fontWeight:'bold', padding:'20px 0px'}}>HƯỚNG DẪN</h1>
            <hr style={{border:'1px solid #ed504e', margin:'20px 20px'}}/>
            <div style={{textAlign:"justify", fontSize:'20px'}}>
                <h3 style={{fontWeight:'bold', padding:'20px 0px'}}>1. Đăng nhập hệ thống</h3>
                <ul style={{listStyleType:'square'}}>
                    <li>Để đăng nhập, người dùng cần phải có tài khoản nội bộ của trường.</li>
                    <li>Sau khi đăng ký bằng tài khoản trường, thực hiện đăng nhập vào hệ thống bằng mã số lẫn mật khẩu.</li>
                    <li>Sau khi đăng nhập, tại vị trí đăng nhập sẽ là tên của cá nhân.</li>
                </ul>
            </div>
            <hr style={{border:'1px solid #ed504e', margin:'20px 20px'}}/>
            <div style={{textAlign:"justify", fontSize:'20px'}}>
                <h3 style={{fontWeight:'bold', padding:'20px 0px'}}>2. Xem thông tin cá nhân</h3>
                <ul style={{listStyleType:'square'}}>
                    <li>Để xem thông tin, sau khi đăng nhập nhấn vào tên cá nhân.</li>
                    <li>Hệ thống sẽ hiển thị thông tin cá nhân lẫn form đổi mật khẩu.</li>
                    <li>Muốn đổi mật khẩu, chỉ cần điền thông tin mật khẩu cũ và điền mật khẩu mới.</li>
                </ul>
            </div>
            <hr style={{border:'1px solid #ed504e', margin:'20px 20px'}}/>
            <div style={{textAlign:"justify", fontSize:'20px'}}>
                <h3 style={{fontWeight:'bold', padding:'20px 0px'}}>3. Tìm kiếm sách</h3>
                <ul style={{listStyleType:'square'}}>
                    <li><strong>Tìm kiếm theo tên</strong>
                        <ul style={{listStyleType:'circle'}}>
                            <li>Điền tên gần đúng của sách vào ô tìm kiếm.</li>
                            <li>Sau khi điền thông tin, nhấn tìm kiếm, màn hình hiển thị kết quả.</li>
                        </ul>
                    </li>
                    <li><strong>Tìm kiếm theo yếu tố</strong>
                        <ul style={{listStyleType:'circle'}}>
                            <li>Có các yếu tố bên trái màn hình (thanh cạnh), bao gồm: danh mục, tác giả, nhà xuất bản, kệ sách.</li>
                            <li>Danh mục: sách cần tìm thuộc các chủ đề nào.</li>
                            <li>Tác giả: sách cần tìm thuộc tên tác giả nào</li>
                            <li>Nhà xuất bản: sách cần tìm thuộc nhà xuất bản nào.</li>
                            <li>Kệ sách: sách cần tìm thuộc kệ nào (tên bắt đầu bằng chữ gì).</li>
                        </ul>
                    </li>
                    <li>Sau khi chọn 1 yếu tố, điền thông tin vào ô hoặc lăn chuột bấm chọn.</li>
                    <li>Màn hình sẽ hiển thị sách theo yếu tố đó.</li>
                    <li>Đối với sách nội bộ sẽ phải hỏi trực tiếp thư viện để mua, không thể tìm trên đây.</li>
                </ul>
            </div>
            <hr style={{border:'1px solid #ed504e', margin:'20px 20px'}}/>
            <div style={{textAlign:"justify", fontSize:'20px'}}>
                <h3 style={{fontWeight:'bold', padding:'20px 0px'}}>4. Mua sách</h3>
                <ul style={{listStyleType:'square'}}>
                    <li><strong>Đối với sách cuốn</strong>
                        <ul style={{listStyleType:'circle'}}>
                            <li>Đối với sách cuốn sẽ được đặt trước, người mua cần đến thư viện để thanh toán và nhận sách.</li>
                            <li>Khi đặt mua, chọn số lượng, nhấn mua, nếu không đủ, hệ thống sẽ hiện dòng thông báo dưới tiêu
                                đề trang.
                            </li>
                        </ul>
                    </li>
                    <li><strong>Đối với sách file</strong>
                        <ul style={{listStyleType:'circle'}}>
                            <li>Đối với sách file, việc mua sẽ thực hiện thanh toán online qua cổng thanh toán VNPAY.</li>
                            <li>Các hình thức gồm quét mã, thanh toán thẻ, thanh toán tài khoản, liên kết thanh toán.</li>
                            <li>Sau khi thanh toán sẽ mua được ngay, phần lịch sử tại menu trên sẽ hiện thông tin sách đã mua lẫn nơi tải sách về.</li>
                        </ul>
                    </li>
                    <li>Sau khi mua luôn có màn hình thông báo thành công, hay đã hủy.</li>
                    <li>Đơn sẽ được duyệt tự động.</li>
                </ul>
            </div>
            <hr style={{border:'1px solid #ed504e', margin:'20px 20px'}}/>
            <div style={{textAlign:"justify", fontSize:'20px'}}>
                <h3 style={{fontWeight:'bold', padding:'20px 0px'}}>5. Hỗ trợ</h3>
                <ul style={{listStyleType:'square'}}>
                    <li>Phần hỗ trợ sẽ hiện các câu hỏi gửi về thư viện.</li>
                    <li>Sau khi điền câu hỏi vào form bên dưới để gửi đi, hệ thống sẽ chờ duyệt câu hỏi từ phía quản trị viên.</li>
                    <li>Nếu tại ghi chú hiện đã hủy, tức là câu hỏi đã bị hủy do 1 số vấn đề không phù hợp.</li>
                    <li>Bên dưới form sẽ là bản đồ chỉ đường đến thư viện.</li>
                </ul>
            </div>
        </div>
    )
}
export default HuongDan;